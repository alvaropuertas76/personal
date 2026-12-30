// Actualiza los datos deportivos de la web (rama "datos").
//
//   node scripts/actualizar-datos.js --salida DIR --garmin FICHERO [--hoja AÑO=FICHERO ...]
//                                    [--tramos "AAAA-MM-DD=swim:metros:segundos,bike:...,run:..."]
//
// DIR contiene actividades.json, que se actualiza junto con resumen.json y entrenamiento.json.
// FICHERO es la respuesta, tal cual, de get_activities_by_date (Garmin) o de get_values (Sheets).
// No publica ni identificadores de Garmin, ni horas, ni pulsaciones, ni los lugares del plan.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { argv, exit } from 'node:process';
import { metresOf, sportOf, summarize } from './datos-lib.js';

const fail = (message) => {
  console.error(`ERROR: ${message}`);
  exit(1);
};

const options = { hoja: [], tramos: [] };
for (let i = 2; i < argv.length; i += 2) {
  const name = argv[i].replace(/^--/, '');
  if (Array.isArray(options[name])) options[name].push(argv[i + 1]);
  else options[name] = argv[i + 1];
}
if (!options.salida || !options.garmin) fail('faltan --salida o --garmin');

/** Acepta el JSON directo o envuelto en bloques de texto, como lo guardan las herramientas. */
const readResult = (file) => {
  const value = JSON.parse(readFileSync(file, 'utf8'));
  if (Array.isArray(value) && value[0]?.text) return JSON.parse(value[0].text);
  return typeof value.text === 'string' ? JSON.parse(value.text) : value;
};
const write = (name, data) =>
  writeFileSync(join(options.salida, name), data);

const madrid = (date) => date.toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
const addDays = (iso, days) => {
  const date = new Date(`${iso}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};
const mondayOf = (iso) => addDays(iso, -((new Date(`${iso}T12:00:00Z`).getUTCDay() + 6) % 7));

const now = new Date();
const today = madrid(now);
const year = today.slice(0, 4);

// ---------- Actividades ----------
const { activities } = readResult(options.garmin);
if (!Array.isArray(activities) || activities.length < 50) {
  fail(`Garmin ha devuelto ${activities?.length ?? 0} actividades; se esperaban al menos 50`);
}
const stored = JSON.parse(readFileSync(join(options.salida, 'actividades.json'), 'utf8'));
const segments = Object.fromEntries(
  options.tramos.map((text) => {
    const [date, list] = text.split('=');
    return [date, list.split(',').map((part) => {
      const [sport, metres, seconds] = part.split(':');
      return [sport, Math.round(metres), Math.round(seconds), 0];
    })];
  })
);

// El día más antiguo puede venir incompleto: solo se sustituye a partir del siguiente
const from = addDays(activities.map((a) => a.start_time.slice(0, 10)).sort()[0], 1);
const before = stored.rows.filter((row) => row[1] < from);
const replaced = stored.rows.filter((row) => row[1] >= from);
const known = new Map(replaced.map((row) => [`${row[1]}|${row[2]}`, row]));

const fresh = [...new Map(activities.map((a) => [a.id, a])).values()]
  .filter((a) => a.start_time.slice(0, 10) >= from)
  .sort((a, b) => a.start_time.localeCompare(b.start_time))
  .map((a) => {
    const date = a.start_time.slice(0, 10);
    // Sin nombres de otras personas («Paseo con Ana»): los datos son públicos
    const name = (a.name ?? '')
      .replace(/ con (?!Mochila|Rueda|R\d|Cycling)[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+/g, '')
      .replace(/\s+/g, ' ').trim().replace(/\.$/, '');
    const old = known.get(`${date}|${name}`);
    const row = [
      0, date, name, a.type ?? 'other',
      Math.round(a.distance_meters ?? 0), Math.round(a.duration_seconds ?? 0), Math.round(a.elevation_gain_meters ?? 0),
      a.event_type === 'race' || old?.[7] ? 1 : 0,
    ];
    if (/multi/.test(row[3])) {
      const parts = old?.[8] ?? segments[date];
      if (parts) row.push(parts);
      else console.warn(`AVISO: "${name}" (${date}) es un triatlón sin tramos; usa --tramos`);
    }
    return row;
  });

if (fresh.length < replaced.length - 5) {
  fail(`desaparecerían ${replaced.length - fresh.length} actividades desde ${from}; no se cambia nada`);
}
const rows = [...before, ...fresh].map((row, index) => [index, ...row.slice(1)]);
const at = now.toISOString();

write('actividades.json', `{"at":"${at}","rows":[\n${rows.map((row) => JSON.stringify(row)).join(',\n')}\n]}\n`);
write('resumen.json', `${JSON.stringify({ at, ...summarize(rows, year) }, null, 1)}\n`);
console.log(`Actividades: ${stored.rows.length} -> ${rows.length} (revisadas desde ${from}); última: ${rows.at(-1)[1]} ${rows.at(-1)[2]}`);

// ---------- Entrenamiento ----------
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const number = (text) => Number(String(text ?? '').replace(/\./g, '').replace(',', '.')) || 0;
const plan = new Map();

for (const entry of options.hoja) {
  const [sheetYear, ...file] = entry.split('=');
  const { values = [] } = readResult(file.join('='));
  for (const cells of values) {
    const match = String(cells[0] ?? '').trim().toLowerCase().match(/^(\d{1,2})-([a-zé]{3})/);
    if (!match || !MONTHS.includes(match[2])) continue;
    const date = `${sheetYear}-${String(MONTHS.indexOf(match[2]) + 1).padStart(2, '0')}-${match[1].padStart(2, '0')}`;
    const text = String(cells[2] ?? '').replace(/\s+/g, ' ').trim();
    // Un día sin rellenar en la hoja no es un día de descanso
    if (text || String(cells[3] ?? '').trim()) plan.set(date, { text, km: number(cells[3]) });
  }
}

if (!plan.size) {
  console.warn('AVISO: sin datos de la hoja; entrenamiento.json no se modifica');
  exit(0);
}

const byDate = Map.groupBy ? Map.groupBy(rows, (row) => row[1]) : rows.reduce((map, row) => map.set(row[1], [...(map.get(row[1]) ?? []), row]), new Map());
const km = (list, sport) => Math.round(metresOf(list, sport) / 10) / 100;
const round = (value) => Math.round(value * 100) / 100;

// Se publica el entreno, pero no el sitio donde se hace
const withoutPlace = (text) =>
  text.replace(/\s*-->.*$/, '').replace(/(\d\s*kgs?\))\s*.*$/i, '$1').replace(/\s+(en|por)\s+[A-ZÁÉÍÓÚÑ]{4,}.*$/, '').trim();

const NO_PLAN = 'Sin plan anotado';
const week = (start) => {
  // Los días que aún no tienen plan en la hoja no se muestran
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i)).filter((fecha) => plan.has(fecha) || fecha <= today);
  const dias = days.map((fecha) => {
    const planned = plan.get(fecha);
    const done = byDate.get(fecha) ?? [];
    const hecho = [['Carrera', 'run'], ['Bici', 'bike'], ['Natación', 'swim']]
      .map(([deporte, sport]) => ({ deporte, km: km(done, sport) }))
      .filter((item) => item.km > 0);
    if (done.some((row) => sportOf(row[3]) === 'gym')) hecho.push({ deporte: 'Fuerza' });
    return { fecha, texto: planned ? withoutPlace(planned.text) : NO_PLAN, plan: planned?.km ?? 0, hecho };
  });
  return {
    inicio: start,
    plan: round(dias.reduce((total, day) => total + day.plan, 0)),
    hechos: round(dias.reduce((total, day) => total + (day.hecho.find((item) => item.deporte === 'Carrera')?.km ?? 0), 0)),
    dias,
  };
};

const current = mondayOf(today);
const hasPlan = (item) => item.dias.some((day) => day.texto !== NO_PLAN);
const semanas = [week(current), ...[7, 14].map((days) => week(addDays(current, days))).filter(hasPlan)];
const historial = Array.from({ length: 8 }, (_, i) => week(addDays(current, (i - 7) * 7)))
  .filter(hasPlan)
  .map(({ inicio, plan: planned, hechos }) => ({ inicio, plan: planned, hechos }));

const plannedToDate = [...plan].filter(([date]) => date.startsWith(year) && date <= today);
write('entrenamiento.json', `${JSON.stringify({
  at, hoy: today, anio: Number(year),
  anual: {
    plan: round(plannedToDate.reduce((total, [, day]) => total + day.km, 0)),
    hechos: km(rows.filter((row) => row[1].startsWith(year)), 'run'),
  },
  semanas, historial,
}, null, 1)}\n`);
console.log(`Entrenamiento: semana del ${current}, ${semanas[0].hechos} de ${semanas[0].plan} km; ${semanas.length - 1} semanas siguientes`);
