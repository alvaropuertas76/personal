// Se ejecuta después de "vite build" y completa la carpeta dist.
import { Buffer } from 'node:buffer';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import process from 'node:process';
import { build } from 'esbuild';

const SITE_URL = 'https://alvaropuertas76.github.io/personal';
const dist = join(process.cwd(), 'dist');

copyFileSync(join(dist, 'index.html'), join(dist, '200.html'));
writeFileSync(join(dist, '.nojekyll'), '');

// Una página HTML por ruta, con su título y su foto: WhatsApp y las redes no
// ejecutan JavaScript, así que solo ven lo que venga escrito en el HTML.
const bundle = await build({
  entryPoints: ['src/utils/buildData.js'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
});
const { calendarFiles, SHARED_PATHS, pageMeta, pageTitle } = await import(
  `data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString('base64')}`
);

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const imageOf = (name) => (existsSync(join(dist, `assets/images/share/${name}.jpg`)) ? name : 'inicio');

for (const path of SHARED_PATHS) {
  const meta = pageMeta(path, 'es');
  const title = escape(pageTitle(path, 'es'));
  const description = escape(meta.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${SITE_URL}${path}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Álvaro Puertas Puñal" />',
    '<meta property="og:locale" content="es_ES" />',
    `<meta property="og:url" content="${SITE_URL}${path}" />`,
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${SITE_URL}/assets/images/share/${imageOf(meta.image)}.jpg" />`,
    '<meta property="og:image:type" content="image/jpeg" />',
    '<meta property="og:image:width" content="1000" />',
    '<meta property="og:image:height" content="525" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n  ');
  const html = template
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/<title>[^<]*<\/title>/, () => tags);
  const file = join(dist, path === '/' ? 'index.html' : `${path}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

mkdirSync(join(dist, 'calendario'), { recursive: true });
for (const [name, content] of calendarFiles()) writeFileSync(join(dist, 'calendario', name), content);

console.log(`✅ ${SHARED_PATHS.length} páginas preparadas para compartir`);
