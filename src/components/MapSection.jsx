import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { loadGoogleMaps } from '../utils/googleMaps';

function MapSection({ coordinates, title, route }) {
  const container = useRef(null);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');

    loadGoogleMaps()
      .then((maps) => {
        if (cancelled || !container.current) return;

        const map = new maps.Map(container.current, {
          center: coordinates,
          zoom: 10,
          mapTypeId: 'terrain',
        });
        new maps.Marker({ position: coordinates, map, title });

        if (route?.length > 1) {
          new maps.Polyline({
            path: route,
            geodesic: true,
            strokeColor: '#f2571d',
            strokeOpacity: 1,
            strokeWeight: 4,
            map,
          });
          const bounds = new maps.LatLngBounds();
          route.forEach((point) => bounds.extend(point));
          map.fitBounds(bounds);
        }
        setStatus('ready');
      })
      .catch((error) => {
        console.error('No se pudo cargar Google Maps:', error.message);
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [coordinates, title, route, attempt]);

  const externalMap = `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`;

  return (
    <div className="relative h-96 w-full rounded-lg mb-4 overflow-hidden bg-raised">
      <div ref={container} className="h-full w-full"></div>
      {status !== 'ready' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          {status === 'loading' ? (
            <p>
              <i className="fas fa-spinner fa-spin mr-2"></i>
              Cargando el mapa...
            </p>
          ) : (
            <>
              <p>No se ha podido cargar el mapa.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  className="px-4 py-2 bg-accent-strong text-white rounded-lg hover:bg-accent transition-colors"
                  onClick={() => setAttempt((n) => n + 1)}
                >
                  Reintentar
                </button>
                <a
                  className="px-4 py-2 border border-line text-ink rounded-lg hover:bg-line transition-colors"
                  href={externalMap}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir en Google Maps
                </a>
              </div>
            </>
          )}
        </div>
      )}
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
  route: PropTypes.arrayOf(point),
};

export default MapSection;
