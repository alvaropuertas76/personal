// Últimas publicaciones de Instagram para la página de redes sociales.
//
//   node scripts/actualizar-instagram.js --salida DIR --desde AAAA-MM-DD --posts FICHERO --reels FICHERO
//   node scripts/actualizar-instagram.js --salida DIR
//
// Los ficheros son las respuestas de Metricool, tal cual. Con --desde se indica desde qué fecha se
// pidieron: lo que haya en la web posterior a esa fecha y ya no salga en Metricool, se quita.
// Sin ficheros solo vuelve a enlazar las portadas guardadas en DIR/instagram.
// Al final escribe las portadas que FALTAN.
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { argv, exit } from 'node:process';

const MAX = 9;
const option = (name) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : null);
const fail = (message) => {
  console.error(`ERROR: ${message}`);
  exit(1);
};

const dir = option('--salida') ?? fail('falta --salida');
const file = join(dir, 'instagram.json');
const covers = join(dir, 'instagram');
mkdirSync(covers, { recursive: true });
const saved = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { posts: [] };

const FIELDS = {
  IGPO02: 'fecha', IGPO03: 'texto', IGPO06: 'url', IGPO07: 'tipo',
  IGRE02: 'fecha', IGRE03: 'texto', IGRE06: 'url',
};
const TYPES = { FEED_CAROUSEL_ALBUM: 'carrusel', FEED_IMAGE: 'foto', FEED_VIDEO: 'video' };

const readRows = (path, reel) => {
  const { headers, rows } = JSON.parse(readFileSync(path, 'utf8'));
  if (headers?.length !== 1 || !Array.isArray(rows)) fail(`formato inesperado en ${path}`);
  return rows.map((row) => {
    const item = {};
    headers[0].columns.forEach((column, i) => FIELDS[column] && (item[FIELDS[column]] = row[i]));
    const id = item.url?.match(/^https:\/\/www\.instagram\.com\/(?:p|reel)\/([\w-]+)\/?$/)?.[1];
    if (!id) fail(`enlace inesperado: ${item.url}`);
    if (!/^\d{14}$/.test(item.fecha)) fail(`fecha inesperada: ${item.fecha}`);
    return {
      id,
      fecha: item.fecha.replace(/^(\d{4})(\d\d)(\d\d).*/, '$1-$2-$3'),
      orden: item.fecha,
      tipo: reel ? 'reel' : TYPES[item.tipo] ?? 'foto',
      url: item.url,
      texto: (item.texto ?? '').trim(),
    };
  });
};

let posts = saved.posts;
if (option('--posts') || option('--reels')) {
  const since = option('--desde') ?? '';
  if (!option('--posts') || !option('--reels') || !/^\d{4}-\d\d-\d\d$/.test(since)) fail('hacen falta --desde, --posts y --reels');
  const fresh = [...readRows(option('--posts'), false), ...readRows(option('--reels'), true)];
  if (!fresh.length) fail('Metricool no ha devuelto ninguna publicación; se deja todo como estaba');
  const ids = new Set(fresh.map((post) => post.id));
  posts = [...fresh, ...posts.filter((post) => post.fecha < since && !ids.has(post.id))];
}

posts = posts
  .sort((a, b) => b.orden.localeCompare(a.orden))
  .slice(0, MAX)
  .map((post) => ({ ...post, imagen: existsSync(join(covers, `${post.id}.jpg`)) }));

// Fuera las portadas de publicaciones que ya no se muestran
const shown = new Set(posts.map((post) => `${post.id}.jpg`));
readdirSync(covers).filter((name) => !shown.has(name)).forEach((name) => unlinkSync(join(covers, name)));

writeFileSync(file, `{"posts":[\n${posts.map((post) => JSON.stringify(post)).join(',\n')}\n]}\n`);

console.log(`${posts.length} publicaciones; la última es del ${posts[0]?.fecha}`);
const missing = posts.filter((post) => !post.imagen);
if (missing.length) {
  console.log(`FALTAN ${missing.length} portadas:`);
  missing.forEach((post) => console.log(`${post.id}  https://www.instagram.com/p/${post.id}/media/?size=l`));
} else console.log('Todas las portadas guardadas');
