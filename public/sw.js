// Permite abrir la web sin conexión con lo último que se haya visto.
// Con conexión, las páginas y los datos se piden siempre a la red, así que
// un despliegue nuevo se ve al momento.
const BASE = '/personal/';
const DATA = 'https://raw.githubusercontent.com/alvaropuertas76/personal/datos/';
const LIMITS = { pages: 60, code: 40, images: 150, data: 40 }; // máximo de elementos guardados

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open('pages')
      .then((cache) => cache.add(BASE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

const save = async (name, request, response) => {
  if (!response.ok) return;
  const cache = await caches.open(name);
  await cache.delete(request); // para que lo reciente quede al final
  await cache.put(request, response);
  const keys = await cache.keys();
  const old = keys.slice(0, Math.max(0, keys.length - LIMITS[name]));
  await Promise.all(old.filter((key) => key.url !== self.location.origin + BASE).map((key) => cache.delete(key)));
};

const fromNetwork = async (event, name, fallback) => {
  try {
    const response = await fetch(event.request);
    event.waitUntil(save(name, event.request, response.clone()));
    return response;
  } catch (error) {
    const saved = (await caches.match(event.request)) ?? (fallback && (await caches.match(fallback)));
    if (saved) return saved;
    throw error;
  }
};

const fromCache = async (event, name, refresh) => {
  const network = async () => {
    const response = await fetch(event.request);
    event.waitUntil(save(name, event.request, response.clone()));
    return response;
  };
  const saved = await caches.match(event.request);
  if (!saved) return network();
  if (refresh) event.waitUntil(network().catch(() => {}));
  return saved;
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (request.url.startsWith(DATA) && request.destination !== 'image') {
    event.respondWith(fromNetwork(event, 'data'));
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

  if (request.mode === 'navigate') {
    event.respondWith(fromNetwork(event, 'pages', request.destination === 'iframe' ? null : BASE));
  } else if (/\/assets\/[^/]+-[\w-]{8}\.(js|css)$/.test(url.pathname)) {
    event.respondWith(fromCache(event, 'code', false)); // el nombre cambia con cada versión
  } else if (request.destination === 'image') {
    event.respondWith(fromCache(event, 'images', true));
  } else {
    event.respondWith(fromNetwork(event, 'data'));
  }
});
