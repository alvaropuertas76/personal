import schedule from '../data/schedule.json';

const DAY = 864e5;

/** Ahora o, para probar la página, la hora de ?fecha=2027-03-07T03:00 */
export const currentTime = () => {
  const test = Date.parse(new URLSearchParams(window.location.search).get('fecha'));
  return Number.isNaN(test) ? Date.now() : test;
};

/** Carreras con seguimiento que no han terminado, o que terminaron hace menos de dos días. */
export const liveRaces = (now) =>
  schedule.races
    .filter((race) => race.live && now < Date.parse(race.live.closes) + 2 * DAY)
    .map((race) => {
      const opens = Date.parse(race.live.opens);
      const closes = Date.parse(race.live.closes);
      return {
        ...race,
        opens,
        closes,
        phase: now < opens ? 'before' : now <= closes ? 'live' : 'after',
        soon: now > opens - 3 * DAY && now <= closes,
      };
    });
