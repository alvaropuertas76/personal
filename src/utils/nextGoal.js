import schedule from '../data/schedule.json';

const WEEKS_OF_TRAINING = 24;

export const addDays = (iso, days) => {
  const date = new Date(`${iso}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

export const mondayOf = (iso) => addDays(iso, -((new Date(`${iso}T12:00:00Z`).getUTCDay() + 6) % 7));

export const daysTo = (iso) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((new Date(`${iso}T00:00:00`) - today) / 864e5);
};

const upcoming = schedule.races.filter((race) => daysTo(race.end ?? race.start) >= 0);

/** El próximo gran objetivo o, si no queda ninguno marcado, la próxima carrera. */
export const NEXT_GOAL = upcoming.find((race) => race.goal) ?? upcoming[0] ?? null;

/** Lunes de cada semana de preparación, desde 24 semanas antes hasta la de la carrera. */
export const TRAINING_WEEKS = NEXT_GOAL
  ? Array.from({ length: WEEKS_OF_TRAINING + 1 }, (_, i) => addDays(mondayOf(NEXT_GOAL.start), (i - WEEKS_OF_TRAINING) * 7))
  : [];

/** Las carreras que hay por el camino. */
export const ON_THE_WAY = NEXT_GOAL
  ? schedule.races.filter((race) => race.start >= TRAINING_WEEKS[0] && race.start < NEXT_GOAL.start)
  : [];
