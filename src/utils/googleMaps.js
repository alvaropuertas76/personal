// Carga la API de Google Maps solo cuando una página necesita un mapa.
// La clave no está en el repositorio: llega de VITE_GOOGLE_MAPS_API_KEY al compilar.
const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

let loading = null;

export function loadGoogleMaps() {
  if (window.google?.maps?.Map) return Promise.resolve(window.google.maps);
  if (!API_KEY) return Promise.reject(new Error('missing-key'));

  loading ??= new Promise((resolve, reject) => {
    const fail = (reason) => {
      loading = null; // permite reintentar
      reject(new Error(reason));
    };
    const timer = setTimeout(() => fail('timeout'), 10000);

    window.onGoogleMapsReady = () => {
      clearTimeout(timer);
      resolve(window.google.maps);
    };

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(API_KEY)}&loading=async&callback=onGoogleMapsReady`;
    script.async = true;
    script.onerror = () => {
      clearTimeout(timer);
      script.remove();
      fail('network');
    };
    document.head.appendChild(script);
  });

  return loading;
}
