import { useEffect, useMemo, useState } from 'react';
import ElevationProfile from './ElevationProfile';
import MapSection from './MapSection';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { formatDate, formatNumber } from '../utils/races';

const SEGMENTS = {
  run: { es: 'carrera a pie', en: 'run' },
  bike: { es: 'ciclismo', en: 'bike' },
};

/**
 * Recorrido y perfil de una carrera, de public/data/rutas/<id>.json:
 * parts: [{ label, km, line: [[lat, lng, km]], profile: [[km, m]] }]
 * label es la fecha de la etapa, "run" o "bike", o no existe si hay un solo tramo.
 */
function RaceRoute({ race }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const [parts, setParts] = useState(null);
  const [selected, setSelected] = useState(null); // etapa elegida, o null para verlas todas
  const [km, setKm] = useState(null); // punto señalado en el perfil

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${import.meta.env.BASE_URL}data/rutas/${race.id}.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => setParts(data.parts))
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.warn('Recorrido no disponible:', error.message);
        setParts([]);
      });
    return () => controller.abort();
  }, [race.id]);

  // Las etapas elegidas, una detrás de otra en kilómetros
  const shown = useMemo(() => {
    let start = 0;
    return (parts ?? []).filter((_, index) => selected === null || selected === index).map((part) => {
      const item = {
        start,
        line: part.line.map(([lat, lng, at]) => [lat, lng, at + start]),
        profile: part.profile?.map(([at, metres]) => [at + start, metres]),
      };
      start += part.km;
      return item;
    });
  }, [parts, selected]);
  const lines = useMemo(() => shown.map(({ line }) => line.map(([lat, lng]) => [lat, lng])), [shown]);
  const profile = useMemo(() => shown.flatMap((part) => part.profile ?? []), [shown]);

  const cursor = useMemo(() => {
    if (km === null || !shown.length) return null;
    const { line } = shown.findLast((part) => part.start <= km) ?? shown[0];
    const next = line.findIndex((point) => point[2] >= km);
    if (next <= 0) return next === 0 ? line[0].slice(0, 2) : line.at(-1).slice(0, 2);
    const [a, b] = [line[next - 1], line[next]];
    const mix = (km - a[2]) / (b[2] - a[2] || 1);
    return [a[0] + (b[0] - a[0]) * mix, a[1] + (b[1] - a[1]) * mix];
  }, [km, shown]);

  const stages = parts?.length > 1;
  const total = (parts ?? []).reduce((sum, part) => sum + part.km, 0);
  const segment = SEGMENTS[parts?.[0]?.label]?.[language];
  const choose = (value) => {
    setKm(null);
    setSelected(value);
  };
  const chip = (active) =>
    `px-4 py-2 rounded-full border whitespace-nowrap ${active ? 'bg-accent-strong border-accent-strong text-white' : 'border-line text-soft hover:border-accent'}`;

  return (
    <section>
      <h2 className="text-2xl font-bold mb-1">{es ? 'El recorrido' : 'The route'}</h2>
      <p className="text-muted mb-4 min-h-6">
        {total > 0 && (
          <>
            {es ? 'Lo que grabó mi reloj' : 'What my watch recorded'}
            {segment && ` ${es ? 'en el tramo de' : 'on the'} ${segment}${es ? '' : ' leg'}`}: {formatNumber(total, language, 1)} km
          </>
        )}
      </p>

      {stages && (
        <div className="flex gap-2 overflow-x-auto pb-4" role="group" aria-label={es ? 'Etapas' : 'Stages'}>
          <button type="button" className={chip(selected === null)} aria-pressed={selected === null} onClick={() => choose(null)}>
            {es ? 'Todas' : 'All'}
          </button>
          {parts.map((part, index) => (
            <button key={part.label} type="button" className={chip(selected === index)} aria-pressed={selected === index} onClick={() => choose(index)}>
              {formatDate(part.label, language, { day: 'numeric', month: 'short' })} · {formatNumber(part.km, language, 1)} km
            </button>
          ))}
        </div>
      )}

      {parts ? (
        <MapSection coordinates={race.coordinates} title={race.title} lines={lines} cursor={cursor} />
      ) : (
        <div className="h-96 rounded-lg bg-raised mb-4" />
      )}
      {profile.length > 1 && (
        <ElevationProfile points={profile} breaks={shown.slice(1).map((part) => part.start)} km={km} onMove={setKm} />
      )}
    </section>
  );
}

export default RaceRoute;
