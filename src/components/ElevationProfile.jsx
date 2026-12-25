import { useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { formatNumber } from '../utils/races';

const HEIGHT = 220;
const PAD = { top: 16, right: 12, bottom: 28, left: 56 };

const niceStep = (range, count) => {
  const raw = range / count;
  const power = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 5, 10].map((n) => n * power).find((step) => step >= raw);
};

const ticks = (from, to, step) => {
  const list = [];
  for (let value = Math.ceil(from / step) * step; value <= to + step / 1000; value += step) list.push(value);
  return list;
};

/** Perfil de altitud. points: [[km, metros]]. Al pasar por encima avisa del km en onMove. */
function ElevationProfile({ points, breaks, km, onMove }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const box = useRef(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const heights = points.map(([, metres]) => metres);
  const [low, high] = [Math.min(...heights), Math.max(...heights)];
  // Al menos 100 m de escala, para que un recorrido llano se vea llano
  const step = niceStep(Math.max(high - low, 100), 4);
  const bottom = Math.floor(low / step) * step;
  const top = Math.max(Math.ceil(high / step) * step, bottom + 100);
  const last = points.at(-1)[0];
  const x = (value) => PAD.left + (value / last) * Math.max(width - PAD.left - PAD.right, 1);
  const y = (value) => HEIGHT - PAD.bottom - ((value - bottom) / (top - bottom)) * (HEIGHT - PAD.top - PAD.bottom);
  const line = points.map(([at, metres], index) => `${index ? 'L' : 'M'}${x(at).toFixed(1)} ${y(metres).toFixed(1)}`).join('');
  const here = km === null ? null : points.reduce((best, point) => (Math.abs(point[0] - km) < Math.abs(best[0] - km) ? point : best));
  const metres = (value) => `${formatNumber(value, language)} m`;

  const move = (event) => {
    const { left } = box.current.getBoundingClientRect();
    onMove(Math.min(last, Math.max(0, ((event.clientX - left - PAD.left) / (width - PAD.left - PAD.right)) * last)));
  };
  const onKeyDown = (event) => {
    const change = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!change) return;
    event.preventDefault();
    onMove(Math.min(last, Math.max(0, (km ?? 0) + (change * last) / 100)));
  };

  return (
    <figure className="bg-surface rounded-lg p-4 md:p-5">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-2">
        <span className="font-semibold text-ink">{es ? 'Perfil de altitud' : 'Elevation profile'}</span>
        <span className="text-sm text-muted tabular-nums">
          {here
            ? `km ${formatNumber(here[0], language, 1)} · ${metres(here[1])}`
            : `${es ? 'Mínima' : 'Lowest'} ${metres(low)} · ${es ? 'máxima' : 'highest'} ${metres(high)}`}
        </span>
      </figcaption>
      <div
        ref={box}
        role="slider"
        tabIndex={0}
        aria-label={es ? 'Kilómetro del perfil' : 'Kilometre on the profile'}
        aria-valuemin={0}
        aria-valuemax={Math.round(last)}
        aria-valuenow={Math.round(km ?? 0)}
        aria-valuetext={here ? `km ${formatNumber(here[0], language, 1)}, ${metres(here[1])}` : undefined}
        className="touch-pan-y cursor-crosshair rounded"
        onPointerMove={move}
        onPointerDown={move}
        onPointerLeave={() => onMove(null)}
        onKeyDown={onKeyDown}
        onBlur={() => onMove(null)}
      >
        <svg width={width} height={HEIGHT} className="block" aria-hidden="true">
          {ticks(bottom, top, step).map((value) => (
            <g key={value}>
              <line x1={PAD.left} x2={width - PAD.right} y1={y(value)} y2={y(value)} stroke="#2c3445" />
              <text x={PAD.left - 8} y={y(value) + 4} textAnchor="end" fontSize="12" className="fill-muted">{metres(value)}</text>
            </g>
          ))}
          {ticks(0, last, niceStep(last, width < 500 ? 4 : 8)).map((value) => (
            <text key={value} x={x(value)} y={HEIGHT - 8} textAnchor={value ? 'middle' : 'start'} fontSize="12" className="fill-muted">
              {value ? formatNumber(value, language) : 'km 0'}
            </text>
          ))}
          <path d={`${line}L${x(last)} ${y(bottom)}L${x(points[0][0])} ${y(bottom)}Z`} fill="#f2571d" fillOpacity="0.18" />
          <path d={line} fill="none" stroke="#f2571d" strokeWidth="2" strokeLinejoin="round" />
          {breaks.map((value) => (
            <line key={value} x1={x(value)} x2={x(value)} y1={PAD.top} y2={HEIGHT - PAD.bottom} stroke="#8b94a7" strokeDasharray="3 4" />
          ))}
          {here && (
            <>
              <line x1={x(here[0])} x2={x(here[0])} y1={PAD.top} y2={HEIGHT - PAD.bottom} stroke="#ffffff" strokeOpacity="0.6" />
              <circle cx={x(here[0])} cy={y(here[1])} r="5" fill="#ffffff" stroke="#f2571d" strokeWidth="2" />
            </>
          )}
        </svg>
      </div>
    </figure>
  );
}

export default ElevationProfile;
