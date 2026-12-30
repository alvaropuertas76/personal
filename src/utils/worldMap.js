import races from '../data/races.json';
import visited from '../data/visitedCountries.json';

// Las etapas cuentan como ultramaratón en el mapa
export const MAP_TYPES = ['marathon', 'ultra', 'triathlon'];
export const mapType = (race) => (race.category === 'staged' ? 'ultra' : race.category);

export const RACE_COUNTRIES = (() => {
  const count = {};
  races.forEach(({ code }) => { count[code] = (count[code] ?? 0) + 1; });
  return Object.entries(count).map(([code, total]) => ({ code, total })).sort((a, b) => b.total - a.total);
})();

export const RACED = new Set(RACE_COUNTRIES.map(({ code }) => code));

// Visitados sin competir
export const VISITED = new Set(visited.extra.filter((code) => !RACED.has(code)));

// Los que solo ha visitado mi mujer: cuentan en la página de Viajes
export const FAMILY_VISITED = visited.familia;

export const MAP_COLORS = {
  raced: { fill: '#d3221c', stroke: '#ff8a80' },
  visited: { fill: '#f28c28', stroke: '#ffc58a' },
  pending: { fill: '#030406', stroke: '#465067' },
};

export const countryName = (code, language) => new Intl.DisplayNames([language], { type: 'region' }).of(code);

// Proyección Natural Earth: la misma con la que se dibujó public/data/mapa-mundi.json
const WIDTH = 1000;
const SCALE = 182.79530581654663;
const OFFSET_Y = 257.94108777745896;
const project = ({ lat, lng }) => {
  const x = (lng * Math.PI) / 180;
  const y = (lat * Math.PI) / 180;
  const y2 = y * y;
  const y4 = y2 * y2;
  return [
    WIDTH / 2 + SCALE * x * (0.8707 - 0.131979 * y2 + y4 * (-0.013791 + y4 * (0.003971 * y2 - 0.001529 * y4))),
    OFFSET_Y - SCALE * y * (1.007226 + y2 * (0.015085 + y4 * (-0.044475 + 0.028874 * y2 - 0.005916 * y4))),
  ];
};

// Un punto por lugar, con todas sus carreras
export const PLACES = (() => {
  const places = new Map();
  races.forEach((race) => {
    const key = `${race.coordinates.lat},${race.coordinates.lng}`;
    if (!places.has(key)) places.set(key, { key, point: project(race.coordinates), races: [] });
    places.get(key).races.push(race);
  });
  return [...places.values()];
})();

export const MAP_SIZE = { width: WIDTH, height: 451 };

const countTypes = (list) => MAP_TYPES.map((type) => [type, list.filter((race) => mapType(race) === type).length]).filter(([, n]) => n);

// Tamaño en píxeles de la etiqueta. En pantallas pequeñas, con el mundo entero, va sin números
const badgeWidth = (types, small) =>
  types.reduce((sum, [, n]) => sum + (small ? 16 : 22) + (n > 1 && !small ? 7 + 7 * String(n).length : 0), 6);

// Junta los lugares cuyas etiquetas se pisarían con este zoom
export const groupPlaces = (places, zoom, small = false) => {
  const height = small ? 21 : 30;
  let groups = places.map((place) => ({ places: [place], races: place.races, x: place.point[0] * zoom, y: place.point[1] * zoom }));
  groups.forEach((group) => { group.types = countTypes(group.races); group.width = badgeWidth(group.types, small); });
  for (let merged = true; merged;) {
    merged = false;
    for (let i = 0; i < groups.length && !merged; i += 1) {
      for (let j = i + 1; j < groups.length; j += 1) {
        const a = groups[i];
        const b = groups[j];
        if (Math.abs(a.x - b.x) < (a.width + b.width) / 2 + 2 && Math.abs(a.y - b.y) < height) {
          const total = a.races.length + b.races.length;
          const next = {
            places: [...a.places, ...b.places],
            races: [...a.races, ...b.races],
            x: (a.x * a.races.length + b.x * b.races.length) / total,
            y: (a.y * a.races.length + b.y * b.races.length) / total,
          };
          next.types = countTypes(next.races);
          next.width = badgeWidth(next.types, small);
          groups = groups.filter((_, k) => k !== i && k !== j).concat(next);
          merged = true;
          break;
        }
      }
    }
  }
  return groups.map((group) => ({ ...group, key: group.places.map((place) => place.key).sort().join('|') }));
};
