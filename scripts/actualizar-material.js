// Actualiza material.json (sección Material de la web) en la rama "datos".
//
//   node scripts/actualizar-material.js --salida DIR --ver
//       Escribe lo que hay guardado: id | km | usos | límite | estado | nota | nombre
//   node scripts/actualizar-material.js --salida DIR [--material FICHERO] [--garmin FICHERO]
//                                       [--carrera "AAAA-MM-DD=id,id" ...]
//
// --material: respuesta de get_gear (Garmin), entera o solo con los artículos que han cambiado,
//             con los mismos campos ({"gear":[{uuid, name, ..., stats:{...}}]}). Lo que no viene, no se toca.
// --garmin:   respuesta de get_activities_by_date; avisa de las carreras sin material anotado.
// --carrera:  material usado ese día (ids de 8 caracteres). Vacío tras el "=" si Garmin no tiene ninguno.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { argv, exit } from 'node:process';

const fail = (message) => {
  console.error(`ERROR: ${message}`);
  exit(1);
};
const options = { carrera: [] };
for (let i = 2; i < argv.length; i += 1) {
  const name = argv[i].replace(/^--/, '');
  if (name === 'ver') options.ver = true;
  else if (name === 'carrera') options.carrera.push(argv[(i += 1)]);
  else options[name] = argv[(i += 1)];
}
if (!options.salida) fail('falta --salida');

const readResult = (file) => {
  const value = JSON.parse(readFileSync(file, 'utf8'));
  if (Array.isArray(value) && value[0]?.text) return JSON.parse(value[0].text);
  return typeof value.text === 'string' ? JSON.parse(value.text) : value;
};
const path = join(options.salida, 'material.json');
const data = JSON.parse(readFileSync(path, 'utf8'));
const byId = new Map(data.items.map((item) => [item.id, item]));

if (options.ver) {
  data.items.forEach((item) => console.log([
    item.id, item.km, item.usos, item.limite ?? '-', item.hasta ? 'retired' : 'active', item.nota ? `nota de ${item.nota.length} letras` : '-', `${item.marca} ${item.nombre}`.trim(),
  ].join(' | ')));
  console.log(`${data.items.length} artículos, actualizado ${data.at}`);
  exit(0);
}

const now = new Date();
const today = now.toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
const days = Math.max(1, Math.ceil((now - new Date(data.at)) / 86400000));
const BRANDS = ['Mount to Coast', 'New Balance', 'Adidas', 'Asics', 'Nike', 'Hoka', 'Salomon', 'Saucony', 'Mizuno', 'Salming', 'Brooks', 'Puma', 'On', 'Altra', 'Kiprun', 'Topo', 'La Sportiva', 'Trek', 'Huub', 'Zoot', 'Zoggs'];
const TYPES = { Shoes: 'zapatillas', Bike: 'bici' };
const clean = (text) => (text ?? '').replace(/\s+/g, ' ').trim();
// Los nombres escritos todo en mayúsculas se pasan a Mayúscula Inicial
const title = (text) => (/[a-z]/.test(text) ? text : text.toLowerCase().replace(/(^|\s)\p{L}/gu, (letter) => letter.toUpperCase()));
const changes = [];

const list = options.material ? readResult(options.material).gear : [];
if (!Array.isArray(list)) fail('el fichero de material no tiene la lista "gear"');
for (const gear of list) {
  const uuid = String(gear.uuid ?? '');
  if (!/^[0-9a-f]{32}$/.test(uuid)) fail(`identificador mal copiado: "${uuid}"`);
  const km = gear.stats?.total_distance_km;
  const usos = gear.stats?.total_activities;
  if (typeof km !== 'number' || !Number.isInteger(usos) || km < 0) fail(`faltan los km o los usos de ${gear.name ?? uuid}`);
  let item = byId.get(uuid.slice(0, 8));
  if (!item) {
    const desde = String(gear.date_begin ?? '').slice(0, 10);
    if (!/^\d{4}-\d\d-\d\d$/.test(desde) || !clean(gear.name || gear.full_name)) fail(`artículo nuevo incompleto: ${uuid}`);
    const text = clean(gear.name || gear.full_name);
    const marca = BRANDS.find((brand) => new RegExp(`\\b${brand}\\b`, 'i').test(`${text} ${clean(gear.full_name)}`)) ?? '';
    const nombre = title(clean(marca ? text.replace(new RegExp(`\\b${marca}\\b`, 'i'), '') : text) || text);
    item = { id: uuid.slice(0, 8), tipo: TYPES[gear.type] ?? 'otros', marca, nombre, desde, usos: 0, km: 0 };
    data.items.push(item);
    byId.set(item.id, item);
    changes.push(`NUEVO ${marca} ${nombre} (${km} km)`);
  } else {
    // Topes para no publicar un número mal copiado
    if (km > item.km + 200 * days) fail(`${item.nombre} pasaría de ${item.km} a ${km} km en ${days} día(s)`);
    if (km < item.km - 100) fail(`${item.nombre} bajaría de ${item.km} a ${km} km`);
    if (Math.abs(km - item.km) >= 0.05 || usos !== item.usos) changes.push(`${item.marca} ${item.nombre}: ${item.km} -> ${km} km`);
  }
  if (km > item.km) item.ultimo = today;
  item.km = km;
  item.usos = usos;
  const set = (key, value) => { if (value) item[key] = value; else delete item[key]; };
  if ('max_distance_km' in gear) set('limite', gear.max_distance_km);
  if ('date_end' in gear) set('hasta', gear.date_end?.slice(0, 10));
  if ('notes' in gear) set('nota', clean(gear.notes));
}

for (const entry of options.carrera) {
  const [date, ids = ''] = entry.split('=');
  const gear = ids.split(',').map((id) => id.trim().slice(0, 8)).filter(Boolean);
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || gear.some((id) => !byId.has(id))) fail(`--carrera "${entry}" no es válida`);
  data.carreras[date] = gear;
  changes.push(`Carrera del ${date}: ${gear.map((id) => byId.get(id).nombre).join(', ') || 'sin material'}`);
}

if (options.garmin) {
  // Desde el maratón hacia arriba, y los multideporte: las carreras que tienen ficha en la web
  readResult(options.garmin).activities
    .filter((a) => a.event_type === 'race' && (a.distance_meters >= 41000 || /multi/.test(a.type ?? '')))
    .filter((a) => !(a.start_time.slice(0, 10) in data.carreras))
    .forEach((a) => console.warn(`FALTA el material de la carrera del ${a.start_time.slice(0, 10)}: get_activity_gear con activity_id ${a.id}`));
}

data.at = now.toISOString();
data.items.sort((a, b) => b.desde.localeCompare(a.desde));
writeFileSync(path, `{"at":"${data.at}","items":[\n${data.items.map((item) => JSON.stringify(item)).join(',\n')}\n],"carreras":${JSON.stringify(data.carreras)}}\n`);
console.log(changes.length ? changes.join('\n') : 'Material sin cambios');
console.log(`Material: ${data.items.length} artículos`);
