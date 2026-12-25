import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { formatDate, localRace, toSeconds } from '../utils/races';

const HEIGHT = 320;
const PAD = { top: 16, right: 16, bottom: 30, left: 46 };
const HALF_HOUR = 1800;
const day = (iso) => Date.parse(iso) / 864e5;

/** Tiempo de cada maratón a lo largo de los años, y la mejor marca en cada momento. */
function MarathonChart({ races }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const box = useRef(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const list = useMemo(
    () => races.map((race) => ({ race, at: day(race.date), seconds: toSeconds(race.time) })).sort((a, b) => a.at - b.at),
    [races]
  );
  const best = list.reduce((min, item, index) => (item.seconds < list[min].seconds ? index : min), 0);
  const [active, setActive] = useState(best);

  const firstYear = Number(list[0].race.date.slice(0, 4));
  const lastYear = Number(list.at(-1).race.date.slice(0, 4)) + 1;
  const [from, to] = [day(`${firstYear}-01-01`), day(`${lastYear}-01-01`)];
  const times = list.map((item) => item.seconds);
  const low = Math.floor(Math.min(...times) / HALF_HOUR) * HALF_HOUR;
  const high = Math.ceil(Math.max(...times) / HALF_HOUR) * HALF_HOUR;
  const x = (at) => PAD.left + ((at - from) / (to - from)) * Math.max(width - PAD.left - PAD.right, 1);
  const y = (seconds) => PAD.top + ((high - seconds) / (high - low)) * (HEIGHT - PAD.top - PAD.bottom);

  // Escalones: la marca personal que tenía en cada fecha
  let record = Infinity;
  const steps = list
    .filter((item) => item.seconds < record && (record = item.seconds))
    .map((item, index) => `${index ? `H${x(item.at)}V` : `M${x(item.at)} `}${y(item.seconds)}`)
    .join('') + `H${x(to)}`;

  const pick = (event) => {
    const { left, top } = box.current.getBoundingClientRect();
    const distance = (item) => Math.hypot(x(item.at) - event.clientX + left, y(item.seconds) - event.clientY + top);
    setActive(list.reduce((near, item, index) => (distance(item) < distance(list[near]) ? index : near), 0));
  };
  const onKeyDown = (event) => {
    const change = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!change) return;
    event.preventDefault();
    setActive(Math.min(list.length - 1, Math.max(0, active + change)));
  };

  const years = [];
  for (let year = firstYear; year < lastYear; year += width < 600 ? 4 : 2) years.push(year);
  const hours = [];
  for (let value = low; value <= high; value += HALF_HOUR) hours.push(value);
  const current = localRace(list[active].race, language);

  return (
    <div className="bg-surface rounded-lg p-4 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-3" aria-live="polite">
        <Link to={`/race/${current.id}`} className="font-semibold text-accent-soft underline underline-offset-4">
          {current.title}, {formatDate(current.date, language, { month: 'long', year: 'numeric' })}
        </Link>
        <strong className="text-2xl text-ink tabular-nums">{current.time}</strong>
      </div>
      <div
        ref={box}
        role="slider"
        tabIndex={0}
        aria-label={es ? 'Maratón señalado' : 'Selected marathon'}
        aria-valuemin={1}
        aria-valuemax={list.length}
        aria-valuenow={active + 1}
        aria-valuetext={`${current.title} ${current.date.slice(0, 4)}, ${current.time}`}
        className="cursor-pointer touch-pan-y rounded"
        onPointerMove={pick}
        onPointerDown={pick}
        onKeyDown={onKeyDown}
      >
        <svg width={width} height={HEIGHT} className="block" aria-hidden="true">
          {hours.map((value) => (
            <g key={value}>
              <line x1={PAD.left} x2={width - PAD.right} y1={y(value)} y2={y(value)} stroke="#2c3445" />
              <text x={PAD.left - 8} y={y(value) + 4} textAnchor="end" fontSize="12" className="fill-muted">
                {Math.floor(value / 3600)}:{String((value % 3600) / 60).padStart(2, '0')}
              </text>
            </g>
          ))}
          {years.map((year) => (
            <text key={year} x={x(day(`${year}-01-01`))} y={HEIGHT - 8} fontSize="12" className="fill-muted">{year}</text>
          ))}
          <path d={steps} fill="none" stroke="#a3adbf" strokeWidth="2" strokeDasharray="5 4" />
          {list.map((item, index) => (
            <circle
              key={item.race.id}
              cx={x(item.at)}
              cy={y(item.seconds)}
              r={index === active ? 8 : 5}
              fill="#f2571d"
              stroke={index === active ? '#ffffff' : '#151a24'}
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>
      <p className="mt-3 text-sm text-muted">
        <span className="inline-block w-3 h-3 rounded-full bg-accent mr-1.5 align-middle" />{es ? 'Maratón' : 'Marathon'}
        <span className="inline-block w-6 border-t-2 border-dashed border-muted ml-5 mr-1.5 align-middle" />{es ? 'Mi mejor marca hasta ese momento' : 'My best time so far'}
      </p>
    </div>
  );
}

export default MarathonChart;
