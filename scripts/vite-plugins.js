import { Buffer } from 'node:buffer';
import { createCipheriv, pbkdf2Sync, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { summarize } from './datos-lib.js';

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

/** Totales del dashboard deportivo para la portada, por si no hay datos en directo. */
export function sportSummary(file) {
  return virtualModule('virtual:sport-summary', () => {
    try {
      const html = readFileSync(file, 'utf8');
      const json = html.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1];
      return summarize(JSON.parse(json).rows);
    } catch (error) {
      console.warn(`\n⚠️  Sin resumen deportivo en la portada: ${error.message}\n`);
      return null;
    }
  });
}

// Qué puede cargar la web y desde dónde. Lo que no esté aquí, el navegador lo bloquea:
// al añadir un servicio externo nuevo hay que incluirlo.
const POLICY = {
  'default-src': ["'self'"],
  'script-src': ["'self'", 'https://www.googletagmanager.com'],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:', 'https:'],
  'font-src': ["'self'", 'data:'],
  'connect-src': [
    "'self'",
    'https://raw.githubusercontent.com',
    'https://www.googleapis.com',
    'https://api.open-meteo.com',
    'https://archive-api.open-meteo.com',
    'https://*.google-analytics.com',
    'https://*.analytics.google.com',
    'https://*.googletagmanager.com',
  ],
  'frame-src': ["'self'", 'https://en.follow.me.cz'],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
};

/** Añade la política de seguridad de contenido (CSP) a la web compilada. */
export function contentPolicy() {
  return {
    name: 'content-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, { path }) {
        if (path.endsWith('404.html')) return html; // solo redirige
        const content = Object.entries(POLICY).map(([name, values]) => `${name} ${values.join(' ')}`).join('; ');
        const tags = `<meta http-equiv="Content-Security-Policy" content="${content}" />\n  <meta name="referrer" content="strict-origin-when-cross-origin" />`;
        return html.replace(/(<meta charset="UTF-8" \/>)/i, `$1\n  ${tags}`);
      },
    },
  };
}
