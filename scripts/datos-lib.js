// Cálculos compartidos entre la compilación de la web y la actualización diaria.
// Fila de actividad: [id, fecha, nombre, tipo, metros, segundos, desnivel, carrera, tramos]
const SPORTS = [
  ['run', /run/],
  ['bike', /cycl|bik|ride/],
  ['swim', /swim/],
  ['gym', /strength/],
  ['walk', /walk|hik|ruck/],
];

export const sportOf = (type) => SPORTS.find(([, pattern]) => pattern.test(type))?.[0] ?? 'other';

export const segmentsOf = (row) => row[8] ?? [[sportOf(row[3]), row[4], row[5], row[6]]];

const sum = (list, pick) => list.reduce((total, item) => total + pick(item), 0);

export const metresOf = (rows, sport) =>
  sum(rows, (row) => sum(segmentsOf(row).filter(([name]) => name === sport), ([, metres]) => metres));

const totals = (rows) => ({
  km: sum(rows, (row) => row[4]) / 1000,
  runKm: metresOf(rows, 'run') / 1000,
  hours: sum(rows, (row) => row[5]) / 3600,
  activities: rows.length,
});

export function summarize(rows, year = null) {
  const years = rows.map((row) => row[1].slice(0, 4)).sort();
  const summary = { ...totals(rows), from: years[0], to: years.at(-1) };
  if (year) summary.anio = { anio: year, ...totals(rows.filter((row) => row[1].startsWith(year))) };
  return summary;
}
