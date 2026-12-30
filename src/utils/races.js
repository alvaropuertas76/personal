import races from '../data/races.json';
import english from '../data/races.en.json';

// Todas las carreras salen de src/data/races.json.
// Para añadir una foto a una ficha: "image": "./assets/images/mi-foto.jpg"
export const RACES = races;

export const TYPE_LABELS = {
  Asfalto: 'Road',
  'Hielo y nieve': 'Ice and snow',
  Montaña: 'Mountain',
  'Por su cuenta': 'Solo',
  Virtual: 'Virtual',
  'Por tiempo': 'Timed',
  Sprint: 'Sprint',
  Olímpico: 'Olympic',
  'Media distancia': 'Half distance',
  'Larga distancia': 'Long distance',
  Ironman: 'Ironman',
  Duatlón: 'Duathlon',
  Relevos: 'Relay',
};

const locale = (language) => (language === 'es' ? 'es-ES' : 'en-GB');

const COUNTRY = new Intl.DisplayNames(['en'], { type: 'region' });

/** La carrera con sus textos en el idioma elegido. Los de races.json están en español. */
export const localRace = (race, language) =>
  language === 'es'
    ? race
    : {
        ...race,
        title: english.titles[race.title] ?? race.title,
        place: english.places[race.place] ?? race.place,
        country: COUNTRY.of(race.code),
        note: english.notes[race.note] ?? race.note,
        photos: race.photos?.map((photo) => ({ ...photo, caption: english.captions[photo.caption] ?? photo.caption })),
      };

export const localEvent = (race, language) =>
  language === 'es' ? race : { ...race, title: race.titleEn ?? race.title, place: race.placeEn ?? race.place, distance: race.distanceEn ?? race.distance };

/**
 * Días de una carrera del calendario: [{ date, stage, part, parts, km }]. Las que van por etapas traen en
 * `stages` la etapa de cada día (la larga ocupa dos) y, si se saben, los kilómetros de cada una en `stageKm`.
 * Si los días no siguen ese orden, `program` los detalla uno a uno: { date, label, title, es } y lo mismo en inglés.
 */
export const raceDays = ({ start, stages, stageKm, program }) => {
  if (program) return program.map((entry) => ({ date: entry.date, entry }));
  if (!stages) return [{ date: start }];
  return stages.map((stage, index) => {
    const date = new Date(`${start}T12:00:00Z`);
    date.setUTCDate(date.getUTCDate() + index);
    return {
      date: date.toISOString().slice(0, 10),
      stage,
      part: index - stages.indexOf(stage) + 1,
      parts: stages.filter((other) => other === stage).length,
      km: stageKm?.[stage - 1],
    };
  });
};

export const formatDate = (iso, language, options = { dateStyle: 'long' }) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(locale(language), options);

export const formatNumber = (value, language, digits = 0) =>
  value.toLocaleString(locale(language), {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
    useGrouping: 'always',
  });

export const toSeconds = (time) => {
  if (!time) return null;
  const [h, m, s = 0] = time.split(':').map(Number);
  return h * 3600 + m * 60 + s;
};

const clock = (seconds) => {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

// Ritmo medio, solo para carreras a pie terminadas
export const pace = ({ category, time, distance }) =>
  category !== 'triathlon' && time && distance ? `${clock(toSeconds(time) / distance)} /km` : null;

export const isFinished = (race) => race.status === 'ok';

export const RACE_TOTALS = (() => {
  const finished = races.filter(isFinished);
  const count = (...categories) => finished.filter((race) => categories.includes(race.category)).length;
  return {
    marathons: finished.filter((race) => race.number).length,
    ultras: count('ultra', 'staged'),
    triathlons: count('triathlon'),
    countries: new Set(races.map((race) => race.country)).size,
  };
})();
