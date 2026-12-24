import { Buffer } from 'node:buffer';
import { createCipheriv, pbkdf2Sync, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';

const MIN_PASSWORD_LENGTH = 12;
const ITERATIONS = 600000;

const virtualModule = (id, load) => ({
  name: id,
  resolveId: (source) => (source === id ? `\0${id}` : null),
  load: (source) => (source === `\0${id}` ? `export default ${JSON.stringify(load())};` : null),
});

/**
 * Cifra los datos de la zona privada con PRIVATE_PASSWORD (PBKDF2 + AES-GCM).
 * La web publicada solo contiene el resultado cifrado: ni la contraseña,
 * ni la clave de la API, ni el identificador del calendario.
 */
export function privateConfig(env) {
  return virtualModule('virtual:private-config', () => {
    const password = env.PRIVATE_PASSWORD;
    const apiKey = env.GOOGLE_CALENDAR_API_KEY;
    const calendarId = env.GOOGLE_CALENDAR_ID;

    if (!password || !apiKey || !calendarId) {
      console.warn(
        '\n⚠️  Zona privada desactivada: faltan PRIVATE_PASSWORD, GOOGLE_CALENDAR_API_KEY o GOOGLE_CALENDAR_ID en .env.local. El resto de la web funciona igual.\n'
      );
      return null;
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      throw new Error(`PRIVATE_PASSWORD debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`);
    }

    const salt = randomBytes(16);
    const iv = randomBytes(12);
    const key = pbkdf2Sync(password, salt, ITERATIONS, 32, 'sha256');
    const cipher = createCipheriv('aes-256-gcm', key, iv);
    const data = Buffer.concat([
      cipher.update(JSON.stringify({ apiKey, calendarId }), 'utf8'),
      cipher.final(),
      cipher.getAuthTag(),
    ]);

    return {
      iterations: ITERATIONS,
      salt: salt.toString('base64'),
      iv: iv.toString('base64'),
      data: data.toString('base64'),
    };
  });
}

/** Totales del dashboard deportivo para la portada. */
export function sportSummary(file) {
  return virtualModule('virtual:sport-summary', () => {
    try {
      const html = readFileSync(file, 'utf8');
      const json = html.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1];
      const { rows } = JSON.parse(json);
      // fila: [id, fecha, nombre, tipo, metros, segundos, desnivel, carrera, tramos]
      const sum = (list, pick) => list.reduce((total, item) => total + pick(item), 0);
      const running = (row) =>
        row[8]
          ? sum(row[8].filter(([sport]) => sport === 'run'), ([, metres]) => metres)
          : /run/.test(row[3])
            ? row[4]
            : 0;
      const years = rows.map((row) => row[1].slice(0, 4)).sort();

      return {
        km: sum(rows, (row) => row[4]) / 1000,
        runKm: sum(rows, running) / 1000,
        hours: sum(rows, (row) => row[5]) / 3600,
        activities: rows.length,
        from: years[0],
        to: years.at(-1),
      };
    } catch (error) {
      console.warn(`\n⚠️  Sin resumen deportivo en la portada: ${error.message}\n`);
      return null;
    }
  });
}
