/*
 * El tiempo en el lugar y el día de cada carrera, con Open-Meteo. No necesita clave y es gratis para webs
 * personales sin publicidad (https://open-meteo.com/en/terms). Hay que citar la fuente (CC BY 4.0).
 * Los dos servidores están autorizados en la política de contenido, en scripts/vite-plugins.js.
 */
const FORECAST = 'https://api.open-meteo.com/v1/forecast';
const ARCHIVE = 'https://archive-api.open-meteo.com/v1/archive';
const DAILY = 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max';

const FORECAST_DAYS = 15; // hasta cuándo hay previsión
const ARCHIVE_DELAY = 7; // días que tarda en estar completo el archivo
const YEARS = 5; // para calcular lo normal en una fecha
const AROUND = 3; // días a cada lado de la fecha

const cache = new Map();

const shift = (iso, days) => {
  const date = new Date(`${iso}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};
const average = (list) => list.reduce((sum, value) => sum + value, 0) / list.length;

/** Un objeto por día: { code, max, min, rain, wind, chance }. */
async function daily(server, { lat, lng }, from, to, extra = '') {
  const query = new URLSearchParams({ latitude: lat, longitude: lng, start_date: from, end_date: to, daily: DAILY + extra, timezone: 'auto' });
  const response = await fetch(`${server}?${query}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { daily: data } = await response.json();
  return data.time
    .map((_, i) => ({
      code: data.weather_code[i],
      max: data.temperature_2m_max[i],
      min: data.temperature_2m_min[i],
      rain: data.precipitation_sum[i],
      wind: data.wind_speed_10m_max[i],
      chance: data.precipitation_probability_max?.[i],
    }))
    .filter((day) => day.max !== null && day.min !== null);
}

async function load(place, date) {
  const today = new Date().toISOString().slice(0, 10);
  if (date > shift(today, FORECAST_DAYS)) {
    // Falta demasiado para una previsión: lo normal en esas fechas
    const lastYear = Number(shift(today, -ARCHIVE_DELAY - AROUND).slice(0, 4)) - 1;
    const years = Array.from({ length: YEARS }, (_, i) => `${lastYear - i}-${date.slice(5).replace('02-29', '02-28')}`);
    const days = (await Promise.all(years.map((day) => daily(ARCHIVE, place, shift(day, -AROUND), shift(day, AROUND))))).flat();
    return {
      kind: 'typical',
      max: average(days.map((day) => day.max)),
      min: average(days.map((day) => day.min)),
      wind: average(days.map((day) => day.wind)),
      chance: average(days.map((day) => (day.rain >= 1 ? 100 : 0))),
    };
  }
  const past = date < today;
  const [day] = date < shift(today, -ARCHIVE_DELAY)
    ? await daily(ARCHIVE, place, date, date)
    : await daily(FORECAST, place, date, date, ',precipitation_probability_max');
  if (!day) throw new Error('Sin datos para ese día');
  return { ...day, kind: past ? 'actual' : 'forecast' };
}

/** El tiempo de un día: 'actual' si ya pasó, 'forecast' si está cerca y 'typical' si aún falta mucho. */
export function getWeather(place, date) {
  const key = `${place.lat},${place.lng},${date}`;
  if (!cache.has(key)) {
    const request = load(place, date);
    request.catch(() => cache.delete(key)); // si falla, se vuelve a intentar la próxima vez
    cache.set(key, request);
  }
  return cache.get(key);
}

// Códigos de tiempo de la OMM
const SKIES = [
  [0, 'fa-sun', 'Despejado', 'Clear sky'],
  [1, 'fa-sun', 'Casi despejado', 'Mostly clear'],
  [2, 'fa-cloud-sun', 'Nubes y claros', 'Partly cloudy'],
  [3, 'fa-cloud', 'Cubierto', 'Overcast'],
  [48, 'fa-smog', 'Niebla', 'Fog'],
  [57, 'fa-cloud-rain', 'Llovizna', 'Drizzle'],
  [67, 'fa-cloud-showers-heavy', 'Lluvia', 'Rain'],
  [77, 'fa-snowflake', 'Nieve', 'Snow'],
  [82, 'fa-cloud-showers-heavy', 'Chubascos', 'Showers'],
  [86, 'fa-snowflake', 'Chubascos de nieve', 'Snow showers'],
  [99, 'fa-cloud-bolt', 'Tormenta', 'Thunderstorm'],
];

export const describeSky = (code, language) => {
  const [, icon, es, en] = SKIES.find(([limit]) => code <= limit) ?? SKIES[3];
  return { icon, text: language === 'es' ? es : en };
};
