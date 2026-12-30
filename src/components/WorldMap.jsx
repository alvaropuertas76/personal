import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import RaceTypeIcon from './RaceTypeIcon';
import { localRace } from '../utils/races';
import { MAP_COLORS, MAP_SIZE, RACED, VISITED, countryName, groupPlaces } from '../utils/worldMap';

const MAX_ZOOM = 60;
const HOME = { k: 1, x: 0, y: 0 };

const Countries = memo(function Countries({ countries, language, onSelect, visited, selected }) {
  return countries.map((country) => {
    const raced = !visited && RACED.has(country.code);
    const active = raced || Boolean(visited?.has(country.code));
    let colors = MAP_COLORS.pending;
    if (raced) colors = MAP_COLORS.raced;
    else if ((visited ?? VISITED).has(country.code)) colors = MAP_COLORS.visited;
    const name = country.code ? countryName(country.code, language) : country.name;
    return (
      <path
        key={country.code ?? country.name}
        d={country.d}
        data-code={country.code}
        fill={selected === country.code ? MAP_COLORS.raced.fill : colors.fill}
        stroke={colors.stroke}
        strokeWidth="0.6"
        vectorEffect="non-scaling-stroke"
        className={active ? 'cursor-pointer hover:brightness-125' : undefined}
        onClick={active ? () => onSelect(country.code) : undefined}
      >
        <title>{name}</title>
      </path>
    );
  });
});

Countries.propTypes = { countries: PropTypes.array.isRequired, language: PropTypes.string.isRequired, onSelect: PropTypes.func.isRequired, visited: PropTypes.instanceOf(Set), selected: PropTypes.string };

const controlClass = 'w-10 h-10 rounded-md bg-surface border border-line text-ink text-xl leading-none hover:border-accent disabled:opacity-40 disabled:hover:border-line';

/** Con `visited` pinta solo esos países, todos del mismo color, y resalta `selected`. Sin él, distingue dónde he competido. */
function WorldMap({ countries, places, focus, language, text, typeNames, onGroup, onCountry, visited, selected }) {
  const box = useRef(null);
  const view = useRef(HOME);
  const frame = useRef(0);
  const pointers = useRef(new Map());
  const dragged = useRef(false);
  const [width, setWidth] = useState(0);
  const [{ k, x, y }, setView] = useState(HOME);

  const base = width / MAP_SIZE.width; // píxeles por unidad del dibujo
  const height = MAP_SIZE.height * base;

  // El mapa nunca se sale del marco
  const apply = useCallback((next) => {
    const zoom = Math.min(MAX_ZOOM, Math.max(1, next.k));
    view.current = {
      k: zoom,
      x: Math.min(0, Math.max(width * (1 - zoom), next.x)),
      y: Math.min(0, Math.max(height * (1 - zoom), next.y)),
    };
    setView(view.current);
  }, [width, height]);

  const animate = useCallback((target) => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(target); return; }
    const from = view.current;
    const start = performance.now();
    // Se mueve el centro del marco y el zoom, para que el viaje sea recto
    const center = (v) => [(width / 2 - v.x) / v.k, (height / 2 - v.y) / v.k];
    const [ax, ay] = center(from);
    const [bx, by] = center(target);
    const step = (now) => {
      const p = Math.min(1, (now - start) / 550);
      const e = 1 - (1 - p) ** 3;
      const zoom = from.k * (target.k / from.k) ** e;
      const mix = target.k === from.k ? e : (1 / from.k - 1 / zoom) / (1 / from.k - 1 / target.k);
      if (p === 1) apply(target);
      else {
        apply({ k: zoom, x: width / 2 - (ax + (bx - ax) * mix) * zoom, y: height / 2 - (ay + (by - ay) * mix) * zoom });
        frame.current = requestAnimationFrame(step);
      }
    };
    frame.current = requestAnimationFrame(step);
  }, [apply, width, height]);

  const zoomBy = (factor) => {
    const zoom = Math.min(MAX_ZOOM, Math.max(1, view.current.k * factor));
    const f = zoom / view.current.k;
    animate({ k: zoom, x: width / 2 - (width / 2 - view.current.x) * f, y: height / 2 - (height / 2 - view.current.y) * f });
  };

  const fit = useCallback((list) => {
    const xs = list.map((place) => place.point[0] * base);
    const ys = list.map((place) => place.point[1] * base);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const zoom = Math.max(1, Math.min(MAX_ZOOM, list.length > 1 ? MAX_ZOOM : 8, (width - 110) / (x1 - x0 || 0.01), (height - 90) / (y1 - y0 || 0.01)));
    animate({ k: zoom, x: width / 2 - ((x0 + x1) / 2) * zoom, y: height / 2 - ((y0 + y1) / 2) * zoom });
  }, [animate, base, width, height]);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(box.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame.current); };
  }, []);

  // Al cambiar el tamaño se vuelve al mapa entero
  useEffect(() => { if (width) apply(HOME); }, [apply, width]);

  // La página pide encuadrar unos lugares, o el mundo si la lista está vacía
  const lastFocus = useRef(null);
  useEffect(() => {
    if (!width || !focus || lastFocus.current === focus) return;
    lastFocus.current = focus;
    if (focus.places.length) fit(focus.places); else animate(HOME);
  }, [focus, fit, animate, width]);

  // Rueda con Ctrl o Cmd (también pellizco del trackpad): así la página se puede desplazar
  useEffect(() => {
    const node = box.current;
    const wheel = (event) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      cancelAnimationFrame(frame.current);
      const rect = node.getBoundingClientRect();
      const [px, py] = [event.clientX - rect.left, event.clientY - rect.top];
      const zoom = Math.min(MAX_ZOOM, Math.max(1, view.current.k * Math.exp(-event.deltaY * 0.01)));
      const f = zoom / view.current.k;
      apply({ k: zoom, x: px - (px - view.current.x) * f, y: py - (py - view.current.y) * f });
    };
    node.addEventListener('wheel', wheel, { passive: false });
    return () => node.removeEventListener('wheel', wheel);
  }, [apply]);

  const down = (event) => {
    if (event.target.closest('[data-control]')) return;
    if (pointers.current.size === 0) dragged.current = false;
    pointers.current.set(event.pointerId, [event.clientX, event.clientY]);
    cancelAnimationFrame(frame.current);
  };
  const move = (event) => {
    if (!pointers.current.has(event.pointerId)) return;
    const measure = () => {
      const points = [...pointers.current.values()];
      const cx = points.reduce((sum, p) => sum + p[0], 0) / points.length;
      const cy = points.reduce((sum, p) => sum + p[1], 0) / points.length;
      return { cx, cy, gap: points.length > 1 ? Math.hypot(points[0][0] - points[1][0], points[0][1] - points[1][1]) : 0 };
    };
    const before = measure();
    const [startX, startY] = pointers.current.get(event.pointerId);
    if (!dragged.current && Math.hypot(event.clientX - startX, event.clientY - startY) < 5) return;
    if (!dragged.current) { dragged.current = true; box.current.setPointerCapture(event.pointerId); }
    pointers.current.set(event.pointerId, [event.clientX, event.clientY]);
    const after = measure();
    const rect = box.current.getBoundingClientRect();
    const zoom = Math.min(MAX_ZOOM, Math.max(1, view.current.k * (before.gap && after.gap ? after.gap / before.gap : 1)));
    const f = zoom / view.current.k;
    apply({
      k: zoom,
      x: after.cx - rect.left - (before.cx - rect.left - view.current.x) * f,
      y: after.cy - rect.top - (before.cy - rect.top - view.current.y) * f,
    });
  };
  const up = (event) => pointers.current.delete(event.pointerId);
  // Soltar después de arrastrar no cuenta como clic
  const swallow = (event) => { if (dragged.current && !event.target.closest('[data-control]')) { event.stopPropagation(); event.preventDefault(); dragged.current = false; } };

  const small = width < 640 && k < 3;
  const groups = useMemo(() => (base ? groupPlaces(places, k * base, small) : []), [places, k, base, small]);

  return (
    <div
      ref={box}
      className="relative w-full overflow-hidden rounded-lg border border-line bg-[#1c2434] select-none"
      style={{ aspectRatio: `${MAP_SIZE.width} / ${MAP_SIZE.height}`, touchAction: k > 1.01 ? 'none' : 'pan-y', cursor: k > 1.01 ? 'grab' : undefined }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerLeave={(event) => { if (!dragged.current) up(event); }}
      onClickCapture={swallow}
    >
      <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${width || 1} ${height || 1}`} role="img" aria-label={text.mapLabel}>
        <g transform={`translate(${x} ${y}) scale(${k * base || 1})`}>
          <Countries countries={countries} language={language} onSelect={onCountry} visited={visited} selected={selected} />
        </g>
      </svg>
      {groups.map((group) => {
        const left = group.x + x;
        const top = group.y + y;
        if (left < -40 || left > width + 40 || top < -20 || top > height + 20) return null;
        const label = `${group.places.length > 1 ? text.places(group.places.length) : localRace(group.races[0], language).place}: ${group.types.map(([type, n]) => `${n} ${typeNames[type][n > 1 ? 1 : 0]}`).join(', ')}`;
        return (
          <button
            key={group.key}
            type="button"
            title={label}
            aria-label={label}
            onClick={() => { if (group.places.length > 1) fit(group.places); onGroup(group); }}
            className="absolute flex items-center gap-0.5 rounded-full bg-black/80 p-[3px] text-xs font-bold text-white ring-1 ring-white/50 hover:ring-2 hover:ring-white hover:z-10 focus-visible:ring-2 focus-visible:ring-white focus-visible:z-10"
            style={{ left: 0, top: 0, transform: `translate(${left}px, ${top}px) translate(-50%, -50%)` }}
          >
            {group.types.map(([type, n]) => (
              <span key={type} className="flex items-center">
                <RaceTypeIcon type={type} size={small ? 15 : 20} />
                {n > 1 && !small && <span className="px-[3px]">{n}</span>}
              </span>
            ))}
          </button>
        );
      })}
      <div data-control className="absolute right-2 bottom-2 flex flex-col gap-1">
        <button type="button" className={controlClass} onClick={() => zoomBy(2)} disabled={k >= MAX_ZOOM} aria-label={text.zoomIn}>+</button>
        <button type="button" className={controlClass} onClick={() => zoomBy(0.5)} disabled={k <= 1} aria-label={text.zoomOut}>−</button>
      </div>
    </div>
  );
}

WorldMap.propTypes = {
  countries: PropTypes.array.isRequired,
  places: PropTypes.array.isRequired,
  focus: PropTypes.shape({ places: PropTypes.array.isRequired }),
  language: PropTypes.string.isRequired,
  text: PropTypes.object.isRequired,
  typeNames: PropTypes.object,
  onGroup: PropTypes.func,
  onCountry: PropTypes.func.isRequired,
  visited: PropTypes.instanceOf(Set),
  selected: PropTypes.string,
};

export default WorldMap;
