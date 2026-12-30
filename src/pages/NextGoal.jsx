import { Link } from '../components/Transitions';
import Comparison from '../components/Comparison';
import WeeklyKm from '../components/WeeklyKm';
import { metresOf, sportOf } from '../../scripts/datos-lib.js';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { useLiveData } from '../utils/liveData';
import { NEXT_GOAL, ON_THE_WAY, TRAINING_WEEKS, addDays, daysTo } from '../utils/nextGoal';
import { RACES, formatDate, formatNumber, localEvent, localRace } from '../utils/races';

const LONG_RUN = 20000; // metros

const clock = (seconds) => `${Math.floor(seconds / 3600)}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')}`;

/** Camino al próximo gran objetivo de schedule.json, con los datos que se actualizan cada noche. */
function NextGoal() {
  const { language } = useLanguage();
  const es = language === 'es';
  const { data: activities, loading } = useLiveData('actividades.json');
  const { data: plan } = useLiveData('entrenamiento.json');

  if (!NEXT_GOAL) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center">
        <h1 className="text-3xl font-bold">{es ? 'Buscando el próximo reto' : 'Looking for the next challenge'}</h1>
        <Link to="/next-challenges?tab=wishlist" className="px-6 py-3 bg-accent-strong hover:bg-accent text-white rounded-lg">
          {es ? 'Ver las carreras soñadas' : 'See my race wishlist'}
        </Link>
      </div>
    );
  }

  const race = localEvent(NEXT_GOAL, language);
  const previous = RACES.find((item) => item.id === NEXT_GOAL.previous);
  const left = daysTo(race.start);
  const number = (value, digits = 0) => formatNumber(value, language, digits);

  const from = TRAINING_WEEKS[0];
  const rows = activities?.rows.filter((row) => row[1] >= from && row[1] < NEXT_GOAL.start) ?? [];
  const runs = rows.filter((row) => sportOf(row[3]) === 'run');
  const longRuns = runs.filter((row) => row[4] >= LONG_RUN).reverse();
  const longest = Math.max(...longRuns.map((row) => row[4]));

  const raceOn = (date) => {
    const raced = RACES.find((item) => item.date === date);
    return raced && (
      <Link to={`/race/${raced.id}`} className="block text-sm text-accent-soft underline underline-offset-4 hover:text-ink">{localRace(raced, language).title}</Link>
    );
  };

  const today = new Date().toLocaleDateString('sv-SE');
  const planned = Object.fromEntries((plan?.semanas ?? []).map((week) => [week.inicio, week.plan]));
  const weeks = TRAINING_WEEKS.map((start) => {
    const end = addDays(start, 6);
    const inWeek = (date) => date >= start && date <= end;
    const event = [...ON_THE_WAY, NEXT_GOAL].find((item) => inWeek(item.start));
    const raced = RACES.find((item) => inWeek(item.date));
    return {
      start,
      done: metresOf(rows.filter((row) => inWeek(row[1])), 'run') / 1000,
      plan: planned[start],
      race: raced ? localRace(raced, language).title : event && localEvent(event, language).title,
      current: inWeek(today),
      past: end < today,
    };
  });

  const figures = [
    [`${number(metresOf(rows, 'run') / 1000)} km`, es ? 'corriendo' : 'of running'],
    [`${number(rows.reduce((sum, row) => sum + row[5], 0) / 3600)} h`, es ? 'de entrenamiento' : 'of training'],
    [`${number(runs.reduce((sum, row) => sum + row[6], 0))} m`, es ? 'de desnivel a pie' : 'climbed on foot'],
    [number(rows.filter((row) => sportOf(row[3]) === 'gym').length), es ? 'sesiones de fuerza' : 'strength sessions'],
  ];

  return (
    <article>
      <header className="relative overflow-hidden">
        {previous?.image && (
          <img src={previous.image} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: `50% ${previous.imagePosition ?? 50}%` }} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-page via-black/70 to-black/50" />
        <div className="relative container mx-auto px-4 pt-20 pb-12 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white">{es ? `Camino a ${race.title}` : `The road to ${race.title}`}</h1>
          <p className="mt-3 text-lg text-white">{race.place} · {formatDate(race.start, language)}</p>
          {left > 0 ? (
            <p className="mt-8 text-white">
              <span className="block text-8xl md:text-9xl font-extrabold leading-none tabular-nums">{left}</span>
              <span className="block mt-2 text-xl">{left === 1 ? (es ? 'día para la salida' : 'day to the start') : es ? 'días para la salida' : 'days to the start'}</span>
            </p>
          ) : (
            <p className="mt-10 text-4xl md:text-6xl font-extrabold text-white">{es ? 'En carrera' : 'Racing now'}</p>
          )}
          <p className="mt-8 max-w-2xl mx-auto text-lg text-white">{race[es ? 'es' : 'en']}</p>
          <p className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-2">
            {previous && (
              <Link to={`/race/${previous.id}`} className="text-white underline underline-offset-4 hover:text-accent-soft">
                {es ? `Así fue en ${previous.date.slice(0, 4)}` : `How it went in ${previous.date.slice(0, 4)}`}
                <span className="sr-only">: {localRace(previous, language).title}</span>
              </Link>
            )}
            <a href={race.website} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4 hover:text-accent-soft">
              {es ? 'Web de la carrera' : 'Race website'}
            </a>
            <Link to="/backpack" className="text-white underline underline-offset-4 hover:text-accent-soft">
              {es ? 'Mi mochila' : 'My backpack'}
            </Link>
            <Link to="/live" className="text-white underline underline-offset-4 hover:text-accent-soft">
              {es ? 'Sígueme en directo' : 'Follow me live'}
            </Link>
            <Link to="/supporter-zone" className="text-white underline underline-offset-4 hover:text-accent-soft">
              {es ? 'Mándame ánimos' : 'Send me a message'}
            </Link>
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-10 space-y-12">
        {!activities ? (
          <p className="bg-surface rounded-lg p-8 text-center text-muted">
            {loading
              ? es ? 'Cargando los entrenamientos...' : 'Loading training data...'
              : es ? 'Ahora mismo no se pueden cargar los entrenamientos. Prueba dentro de un rato.' : 'Training data is not available right now. Please try again later.'}
          </p>
        ) : (
          <>
            <section>
              <h2 className="text-2xl font-bold mb-5">
                {es ? 'Lo que llevo desde el' : 'So far, since'} {formatDate(from, language, { day: 'numeric', month: 'long' })}
              </h2>
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {figures.map(([value, label]) => (
                  <div key={label} className="bg-surface rounded-lg p-5 flex flex-col-reverse justify-end">
                    <dt className="text-muted mt-1">{label}</dt>
                    <dd className="text-2xl md:text-3xl font-bold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-5">{es ? 'Kilómetros corriendo cada semana' : 'Running kilometres each week'}</h2>
              <WeeklyKm weeks={weeks} />
              <p className="mt-4">
                <Link to="/next-challenges?tab=training" className="text-accent-soft underline underline-offset-4 hover:text-ink">
                  {es ? 'Ver el plan de esta semana, día a día' : 'See this week’s plan, day by day'}
                </Link>
              </p>
            </section>

            {previous && (
              <section>
                <h2 className="text-2xl font-bold mb-1">
                  {es ? `Esta preparación y la de ${previous.date.slice(0, 4)}` : `This build-up and the one for ${previous.date.slice(0, 4)}`}
                </h2>
                <p className="text-muted mb-5">{es ? 'Kilómetros corriendo acumulados en las 24 semanas anteriores a la de la carrera.' : 'Total running distance over the 24 weeks before race week.'}</p>
                <Comparison rows={activities.rows} goal={NEXT_GOAL} previous={previous} updated={new Date(activities.at).toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' })} />
              </section>
            )}

            <section>
              <h2 className="text-2xl font-bold mb-1">{es ? 'Tiradas largas' : 'Long runs'}</h2>
              <p className="text-muted mb-5">{es ? 'De 20 km en adelante.' : '20 km or more.'}</p>
              {longRuns.length ? (
                <ul className="focus-list bg-surface rounded-lg divide-y divide-line">
                  {longRuns.map((row) => (
                    <li key={row[0]} className="px-5 py-3 grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[12rem_minmax(0,1fr)_auto] gap-x-4 items-center">
                      <span className="text-soft">{formatDate(row[1], language, { day: 'numeric', month: 'long' })}{raceOn(row[1])}</span>
                      <span className="hidden sm:block h-2.5 rounded-r bg-accent" style={{ width: `${(row[4] / longest) * 100}%` }} />
                      <span className="text-right">
                        <strong className="text-lg text-ink">{number(row[4] / 1000, 1)} km</strong>
                        <span className="block text-sm text-muted">{clock(row[5])} h · {number(row[6])} m {es ? 'de subida' : 'climbed'}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="bg-surface rounded-lg p-6 text-muted">{es ? 'Todavía ninguna.' : 'None yet.'}</p>
              )}
            </section>

            {ON_THE_WAY.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-5">{es ? 'Paradas en el camino' : 'Stops along the way'}</h2>
                <ul className="focus-list space-y-4">
                  {ON_THE_WAY.map((item) => localEvent(item, language)).map((item) => (
                    <li key={item.start} className="bg-surface rounded-lg p-5">
                      <strong className="block text-xl text-ink">{item.title}</strong>
                      <span className="text-muted">{formatDate(item.start, language)} · {item.place} · {item.distance}</span>
                      <p className="mt-2">{item[es ? 'es' : 'en']}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <p className="text-sm text-muted">
              {es ? 'Se actualiza solo cada noche. Última vez:' : 'Updated automatically every night. Last update:'}{' '}
              {new Date(activities.at).toLocaleString(es ? 'es-ES' : 'en-GB', { dateStyle: 'long', timeStyle: 'short' })}
            </p>
          </>
        )}
      </div>
    </article>
  );
}

export default NextGoal;
