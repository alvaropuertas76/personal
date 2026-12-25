import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import 'leaflet/dist/leaflet.css';
import { useLanguage } from '../translations/LanguageContext.jsx';

// Mapa de OpenStreetMap: no necesita clave ni cuenta.
const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const ACCENT = '#f2571d';

/**
 * `lines`: recorridos que se dibujan, cada uno una lista de [lat, lng].
 * `cursor`: punto [lat, lng] que se resalta sobre el recorrido.
 */
function MapSection({ coordinates, title, lines, cursor }) {
  const es = useLanguage().language === 'es';
  const container = useRef(null);
  const cursorMarker = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let map = null;

    // La librería solo se descarga al abrir un mapa
    import('leaflet')
      .then(({ default: L }) => {
        if (cancelled || !container.current) return;

        map = L.map(container.current, { scrollWheelZoom: false }).setView(coordinates, 10);
        L.tileLayer(TILES, { maxZoom: 19, attribution: ATTRIBUTION }).addTo(map);

        const dot = (point, options) =>
          L.circleMarker(point, { color: '#ffffff', weight: 3, fillColor: ACCENT, fillOpacity: 1, radius: 7, ...options }).addTo(map);

        if (lines?.length) {
          map.fitBounds(L.featureGroup(lines.map((line) => L.polyline(line, { color: ACCENT, weight: 4 }).addTo(map))).getBounds(), {
            padding: [24, 24],
          });
          dot(lines.at(-1).at(-1), { fillColor: '#0b0e14' });
          dot(lines[0][0]);
          cursorMarker.current = dot(lines[0][0], { fillColor: '#ffffff', radius: 6, opacity: 0, fillOpacity: 0 });
          return;
        }

        const marker = dot(coordinates, { radius: 9 });
        if (title) {
          const label = document.createElement('span');
          label.textContent = title;
          marker.bindTooltip(label, { direction: 'top', offset: [0, -8] });
        }
      })
      .catch((error) => {
        console.error('No se pudo cargar el mapa:', error.message);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      cursorMarker.current = null;
      map?.remove();
    };
  }, [coordinates, title, lines]);

  useEffect(() => {
    const marker = cursorMarker.current;
    if (!marker) return;
    if (cursor) marker.setLatLng(cursor);
    marker.setStyle({ opacity: cursor ? 1 : 0, fillOpacity: cursor ? 1 : 0 });
  }, [cursor]);

  const externalMap = `https://www.openstreetmap.org/?mlat=${coordinates.lat}&mlon=${coordinates.lng}#map=11/${coordinates.lat}/${coordinates.lng}`;

  return (
    <div className="mb-4">
      {failed ? (
        <div className="h-96 w-full rounded-lg bg-raised flex items-center justify-center">
          <p>{es ? 'No se ha podido cargar el mapa.' : 'The map could not be loaded.'}</p>
        </div>
      ) : (
        // "isolate" evita que el mapa tape el menú al hacer scroll
        <div ref={container} className="map-dark isolate h-96 w-full rounded-lg bg-raised"></div>
      )}
      <a
        className="inline-block mt-3 text-accent-soft hover:text-ink transition-colors"
        href={externalMap}
        target="_blank"
        rel="noopener noreferrer"
      >
        {es ? 'Abrir el mapa en grande' : 'Open the larger map'}
      </a>
    </div>
  );
}

const point = PropTypes.shape({
  lat: PropTypes.number.isRequired,
  lng: PropTypes.number.isRequired,
});

MapSection.propTypes = {
  coordinates: point.isRequired,
  title: PropTypes.string,
  lines: PropTypes.arrayOf(PropTypes.array),
  cursor: PropTypes.arrayOf(PropTypes.number),
};

export default MapSection;
