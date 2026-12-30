import { useLayoutEffect, useRef, useState } from 'react';
import { metresOf, sportOf } from '../../scripts/datos-lib.js';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { TRAINING_WEEKS, addDays, mondayOf } from '../utils/nextGoal';
import { RACES, formatNumber, localRace } from '../utils/races';

const HEIGHT = 280;
const PAD = { top: 20, right: 20, bottom: 32, left: 52 };
const DAYS = (TRAINING_WEEKS.length - 1) * 7; // las semanas completas antes de la semana de la carrera
const COLORS = { now: '#f2571d', before: '#a3adbf' };

/** Compara la preparación actual con la del intento anterior, a los mismos días de la salida. */
function Comparison({ rows, goal, previous, updated }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const box = useRef(null);
  const [width, setWidth] = useState(0);
  const [picked, setPicked] = useState(null);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  // Días de preparación con datos: hasta el último día actualizado
  const elapsed = Math.min(DAYS, Math.round((Date.parse(updated) - Date.parse(TRAINING_WEEKS[0])) / 864e5) + 1);
  if (elapsed < 7) return null;

  const campaign = (raceDate) => {
    const from = addDays(mondayOf(raceDate), -DAYS);
    const part = (days) => rows.filter((row) => row[1] >= from && row[1] < addDays(from, days));
    const day = new Map();
    part(DAYS).forEach((row) => day.set(row[1], (day.get(row[1]) ?? 0) + metresOf([row], 'run') / 1000));
    let total = 0;
    const line = [0];
    for (let i = 0; i < DAYS; i += 1) line.push((total += day.get(addDays(from, i)) ?? 0));
    const same = part(elapsed);
    const runs = same.filter((row) => sportOf(row[3]) === 'run');
    return {
      line,
      km: line[elapsed],
      hours: same.reduce((sum, row) => sum + row[5], 0) / 3600,
      climb: runs.reduce((sum, row) => sum + row[6], 0),
      long: runs.filter((row) => row[4] >= 20000).length,
      gym: same.filter((row) => sportOf(row[3]) === 'gym').length,
      races: RACES.filter((race) => race.date >= from && race.date < addDays(from, elapsed)).map((race) => localRace(race, language).title),
    };
  };

  const now = campaign(goal.start);
  const before = campaign(previous.date);
  const years = { now: goal.start.slice(0, 4), before: previous.date.slice(0, 4) };
  const step = 500;
  const top = Math.ceil(Math.max(...before.line, ...now.line, 500) / step) * step;
  const x = (day) => PAD.left + (day / DAYS) * Math.max(width - PAD.left - PAD.right, 1);
  const y = (km) => PAD.top + (1 - km / top) * (HEIGHT - PAD.top - PAD.bottom);
  const path = (line) => line.map((km, day) => `${day ? 'L' : 'M'}${x(day).toFixed(1)} ${y(km).toFixed(1)}`).join('');
  const day = picked ?? elapsed;
  const weeksLeft = Math.round((DAYS - day) / 7);
  const km = (value) => `${formatNumber(Math.round(value), language)} km`;
  const grid = Array.from({ length: top / step + 1 }, (_, i) => i * step);

  const move = (event) => {
    const { left } = box.current.getBoundingClientRect();
    setPicked(Math.min(DAYS, Math.max(0, Math.round(((event.clientX - left - PAD.left) / (width - PAD.left - PAD.right)) * DAYS))));
  };
  const onKeyDown = (event) => {
    const change = { ArrowLeft: -7, ArrowRight: 7 }[event.key];
    if (!change) return;
    event.preventDefault();
    setPicked(Math.min(DAYS, Math.max(0, day + change)));
  };

  const table = [
    [es ? 'Corriendo' : 'Running', km(before.km), km(now.km)],
    [es ? 'Entrenamiento total' : 'Total training', ...[before, now].map((item) => `${formatNumber(Math.round(item.hours), language)} h`)],
    [es ? 'Desnivel a pie' : 'Climbed on foot', ...[before, now].map((item) => `${formatNumber(item.climb, language)} m`)],
    [es ? 'Tiradas de 20 km o más' : 'Runs of 20 km or more', before.long, now.long],
    [es ? 'Sesiones de fuerza' : 'Strength sessions', before.gym, now.gym],
  ];
  const label = `${es ? 'A' : ''} ${weeksLeft} ${es ? `${weeksLeft === 1 ? 'semana' : 'semanas'} de la semana de carrera` : `${weeksLeft === 1 ? 'week' : 'weeks'} before race week`}`.trim();

  return (
    <div className="space-y-6">
      <div className="bg-surface rounded-lg p-4 md:p-6">
        <p className="mb-3 min-h-[3.25rem]" aria-live="polite">
          <span className="block text-muted">{label}</span>
          <span className="flex flex-wrap gap-x-6">
            {day <= elapsed && (
              <span><span className="inline-block w-4 border-t-[3px] align-middle mr-2" style={{ borderColor: COLORS.now }} />{years.now}: <strong className="text-ink">{km(now.line[day])}</strong></span>
            )}
            <span><span className="inline-block w-4 border-t-[3px] align-middle mr-2" style={{ borderColor: COLORS.before }} />{years.before}: <strong className="text-ink">{km(before.line[day])}</strong></span>
          </span>
        </p>
        <div
          ref={box}
          role="slider"
          tabIndex={0}
          aria-label={es ? 'Semana de preparación' : 'Training week'}
          aria-valuemin={0}
          aria-valuemax={DAYS}
          aria-valuenow={day}
          aria-valuetext={`${label}. ${day <= elapsed ? `${years.now}: ${km(now.line[day])}. ` : ''}${years.before}: ${km(before.line[day])}`}
          className="cursor-crosshair touch-pan-y rounded"
          onPointerMove={move}
          onPointerDown={move}
          onPointerLeave={() => setPicked(null)}
          onKeyDown={onKeyDown}
        >
          <svg width={width} height={HEIGHT} className="block" aria-hidden="true">
            {grid.map((value) => (
              <g key={value}>
                <line x1={PAD.left} x2={width - PAD.right} y1={y(value)} y2={y(value)} stroke="#2c3445" />
                <text x={PAD.left - 8} y={y(value) + 4} textAnchor="end" fontSize="12" className="fill-muted">{formatNumber(value, language)}</text>
              </g>
            ))}
            {[0, DAYS / 2, DAYS].map((value) => (
              <text key={value} x={x(value)} y={HEIGHT - 8} fontSize="12" className="fill-muted" textAnchor={value === 0 ? 'start' : value === DAYS ? 'end' : 'middle'}>
                {value === DAYS ? (es ? 'Carrera' : 'Race') : `−${(DAYS - value) / 7} ${es ? 'sem.' : 'wk'}`}
              </text>
            ))}
            <path d={path(before.line)} fill="none" stroke={COLORS.before} strokeWidth="2" strokeLinejoin="round" />
            <path d={path(now.line.slice(0, elapsed + 1))} fill="none" stroke={COLORS.now} strokeWidth="3" strokeLinejoin="round" />
            <line x1={x(day)} x2={x(day)} y1={PAD.top} y2={HEIGHT - PAD.bottom} stroke="#ffffff" strokeOpacity="0.4" />
            <circle cx={x(day)} cy={y(before.line[day])} r="5" fill={COLORS.before} stroke="#151a24" strokeWidth="2" />
            {day <= elapsed && <circle cx={x(day)} cy={y(now.line[day])} r="5" fill={COLORS.now} stroke="#151a24" strokeWidth="2" />}
          </svg>
        </div>
      </div>

      <div className="bg-surface rounded-lg p-4 md:p-6">
        <table className="w-full">
          <caption className="text-left font-semibold text-ink pb-3">{es ? 'A los mismos días de la salida' : 'The same number of days from the start'}</caption>
          <thead className="text-sm text-muted">
            <tr>
              <th className="py-2" aria-label={es ? 'Dato' : 'Figure'} />
              <th className="py-2 pl-3 text-right font-medium">{years.before}</th>
              <th className="py-2 pl-3 text-right font-medium">{years.now}</th>
            </tr>
          </thead>
          <tbody className="focus-list tabular-nums">
            {table.map(([name, a, b]) => (
              <tr key={name} className="border-t border-line">
                <th scope="row" className="py-3 text-left font-normal">{name}</th>
                <td className="py-3 pl-3 text-right whitespace-nowrap">{a}</td>
                <td className="py-3 pl-3 text-right whitespace-nowrap font-bold text-ink">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {(before.races.length > 0 || now.races.length > 0) && (
          <p className="mt-4 text-sm text-muted">
            {es ? 'Los totales incluyen las carreras de esas semanas' : 'Totals include the races in those weeks'}
            {before.races.length > 0 && `. ${es ? 'Para' : 'For'} ${years.before}: ${before.races.join(', ')}`}
            {now.races.length > 0 && `. ${es ? 'Para' : 'For'} ${years.now}: ${now.races.join(', ')}`}.
          </p>
        )}
      </div>
    </div>
  );
}

export default Comparison;
