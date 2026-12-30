import { useState } from 'react';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { RACES, formatNumber, isFinished, localRace, toSeconds } from '../utils/races';

const MARATHON = 42.195;
const HOME_ZONE = 'Europe/Madrid';
const STEP = 5 * 60;

// De partida, el objetivo de la carrera (live.target) o, si no hay, el tiempo de mi último maratón
const LAST = RACES.filter((race) => race.number && isFinished(race)).reduce((last, race) => (race.date > last.date ? race : last));

const clock = (seconds) => `${Math.floor(seconds / 3600)}:${String(Math.round((seconds % 3600) / 60)).padStart(2, '0')}`;

/** A qué hora debería pasar por cada punto de control de un maratón, según el tiempo final que se elija. */
function ExpectedSplits({ race, start, now }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const [finish, setFinish] = useState(() => Math.round(toSeconds(race.live.target ?? LAST.time) / STEP) * STEP);
  const city = es ? race.live.city : race.live.cityEn;
  const time = (value, timeZone, options) => new Date(value).toLocaleString(es ? 'es-ES' : 'en-GB', { hour: '2-digit', minute: '2-digit', timeZone, ...options });
  const at = (km) => start + ((finish * km) / MARATHON) * 1000;
  const name = (km) => {
    if (km === MARATHON) return es ? 'Meta' : 'Finish';
    if (km === MARATHON / 2) return es ? 'Media maratón' : 'Halfway';
    return `km ${km}`;
  };
  const target = race.live.target && toSeconds(race.live.target);
  const perKm = Math.round(target / MARATHON / 5) * 5;
  const targetPace = `${Math.floor(perKm / 60)}:${String(perKm % 60).padStart(2, '0')}`;
  const last = `${localRace(LAST, language).title}, ${LAST.time}`;
  let origin = es ? `De partida, lo que tardé en mi último maratón: ${last}.` : `It starts from my latest marathon time: ${last}.`;
  if (target) {
    origin = es
      ? `De partida, mi plan: ${clock(target)} h, a unos ${targetPace} min por kilómetro.`
      : `It starts from my plan: ${clock(target)} h, at about ${targetPace} min per km.`;
  }
  const rows = [0, ...race.live.splits];
  const next = rows.find((km) => at(km) > now);
  const running = now >= start && next !== undefined;
  const km = running ? ((now - start) / 1000 / finish) * MARATHON : null;

  return (
    <div className="bg-surface rounded-lg p-5 md:p-6">
      <h3 className="text-xl font-bold text-ink">{es ? 'A qué hora debería pasar' : 'When I should pass'}</h3>
      {running && (
        <p className="mt-3 text-lg text-ink bg-accent-tint rounded-lg p-4">
          {es ? 'Según este cálculo, ahora iría por el ' : 'By this estimate, I would now be around '}
          <strong>km {formatNumber(km, language, 1)}</strong>.
        </p>
      )}
      <label className="block mt-4">
        <span className="flex justify-between gap-4 text-ink">
          <span>{es ? 'Si acabo en' : 'If I finish in'}</span>
          <strong className="text-xl tabular-nums">{clock(finish)} h</strong>
        </span>
        <input
          type="range"
          min={3 * 3600}
          max={6 * 3600}
          step={STEP}
          value={finish}
          onChange={(event) => setFinish(Number(event.target.value))}
          aria-valuetext={`${clock(finish)} h`}
          className="w-full mt-2 accent-[#f2571d]"
        />
      </label>
      <p className="text-sm text-muted mt-1">
        {origin} {es ? 'Muévelo para probar otros tiempos.' : 'Move it to try other times.'}
      </p>
      <table className="w-full mt-5 text-left">
        <thead className="text-sm text-muted">
          <tr>
            <th className="py-2 font-medium">{es ? 'Punto' : 'Point'}</th>
            <th className="py-2 pl-4 font-medium text-right align-bottom">{es ? 'Hora en España' : 'Time in Spain'}</th>
            <th className="py-2 pl-4 font-medium text-right align-bottom">{es ? `Hora en ${city}` : `Time in ${city}`}</th>
          </tr>
        </thead>
        <tbody className="focus-list tabular-nums">
          {rows.map((point) => (
            <tr key={point} className={`border-t border-line ${point === next && running ? 'bg-accent-tint' : ''}`}>
              <td className="py-3 text-ink">{point ? name(point) : es ? 'Salida' : 'Start'}</td>
              <td className="py-3 text-right font-bold text-ink">{time(at(point), HOME_ZONE)}</td>
              <td className="py-3 text-right text-muted">{time(at(point), race.live.timeZone)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-muted mt-4">
        {es
          ? `Es un cálculo a ritmo constante, no mi posición real. En España, la salida es el ${time(start, HOME_ZONE, { weekday: 'long', day: 'numeric', month: 'long' })}, y se sale por grupos, así que puede retrasarse unos minutos.`
          : `This is an even-pace estimate, not my real position. In Spain, the start is on ${time(start, HOME_ZONE, { weekday: 'long', day: 'numeric', month: 'long' })}. Runners set off in groups, so mine may be a few minutes later.`}
      </p>
    </div>
  );
}

export default ExpectedSplits;
