import schedule from '../data/schedule.json';
import { localEvent } from './races';

// Citas de calendario de las próximas carreras. build-utils.js escribe los ficheros .ics.
export const SITE_URL = 'https://alvaropuertas76.com';

const day = (iso, extra = 0) => {
  const date = new Date(`${iso}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + extra);
  return date.toISOString().slice(0, 10).replace(/-/g, '');
};
const instant = (time) => `${new Date(time).toISOString().slice(0, 19).replace(/[-:]/g, '')}Z`;

/** Con hora exacta si se conoce (live.target); si no, de día entero. El final de un día entero no se incluye. */
const times = (race) => {
  if (!race.live?.target) return { allDay: true, start: day(race.start), end: day(race.end ?? race.start, 1) };
  const [hours, minutes] = race.live.target.split(':').map(Number);
  const start = Date.parse(race.live.opens);
  return { allDay: false, start: instant(start), end: instant(start + (hours * 60 + minutes) * 6e4) };
};

const details = (item, language) => {
  const race = localEvent(item, language);
  const es = language === 'es';
  const page = item.live ? `${SITE_URL}/live` : `${SITE_URL}/next-challenges`;
  return {
    title: `Álvaro: ${race.title}`,
    place: race.place,
    page,
    text: `${race.distance}.${race.tentative ? (es ? ' La fecha puede cambiar.' : ' The date is subject to change.') : ''} ${
      item.live ? (es ? 'Sígueme en directo:' : 'Follow me live:') : es ? 'Más información:' : 'More information:'
    } ${page}`,
  };
};

export const raceSlug = (race) => `${race.title.normalize('NFD').replace(/[^\w ]/g, '').trim().toLowerCase().replace(/ +/g, '-')}-${race.start.slice(0, 4)}`;

export const googleUrl = (race, language) => {
  const { title, place, text } = details(race, language);
  const { start, end } = times(race);
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${start}/${end}`, location: place, details: text })}`;
};

const escape = (text) => text.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');

// Las líneas de un .ics no pueden pasar de 75 bytes
const fold = (line) => {
  const lines = [''];
  let size = 0;
  for (const char of line) {
    const bytes = new TextEncoder().encode(char).length;
    if (size + bytes > 73) {
      lines.push('');
      size = 0;
    }
    lines[lines.length - 1] += char;
    size += bytes;
  }
  return lines.join('\r\n ');
};

const icsFile = (races, language) => {
  const events = races.flatMap((race) => {
    const { title, place, page, text } = details(race, language);
    const { allDay, start, end } = times(race);
    const type = allDay ? ';VALUE=DATE' : '';
    return [
      'BEGIN:VEVENT',
      // El identificador conserva el dominio antiguo para no duplicar las carreras ya añadidas
      `UID:${raceSlug(race)}@alvaropuertas76.github.io`,
      `DTSTAMP:${new Date().toISOString().slice(0, 10).replace(/-/g, '')}T000000Z`,
      `DTSTART${type}:${start}`,
      `DTEND${type}:${end}`,
      `SUMMARY:${escape(title)}`,
      `LOCATION:${escape(place)}`,
      `DESCRIPTION:${escape(text)}`,
      `URL:${page}`,
      'END:VEVENT',
    ];
  });
  const name = language === 'es' ? 'Carreras de Álvaro Puertas' : 'Álvaro Puertas races';
  return `${['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Alvaro Puertas//Carreras//ES', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${name}`, 'REFRESH-INTERVAL;VALUE=DURATION:P1D', ...events, 'END:VCALENDAR'].map(fold).join('\r\n')}\r\n`;
};

/** [nombre del fichero, contenido] de cada carrera y del calendario con todas. */
export const calendarFiles = () =>
  ['es', 'en'].flatMap((language) => [
    [`carreras-${language}.ics`, icsFile(schedule.races, language)],
    ...schedule.races.map((race) => [`${raceSlug(race)}-${language}.ics`, icsFile([race], language)]),
  ]);
