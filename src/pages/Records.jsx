import { Link, SharedLink } from '../components/Transitions';
import MarathonChart from '../components/MarathonChart';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { RACES, formatDate, formatNumber, isFinished, localRace, toSeconds } from '../utils/races';

// Todo sale de races.json, así que se actualiza solo al añadir una carrera.
const FINISHED = RACES.filter(isFinished);
const least = (list, value) => list.reduce((best, race) => (value(race) < value(best) ? race : best));
const most = (list, value) => least(list, (race) => -value(race));
const seconds = (race) => toSeconds(race.time);
const secondsPerKm = (race) => seconds(race) / race.distance;

const OFFICIAL = FINISHED.filter((race) => race.number);
const NON_STOP = FINISHED.filter((race) => race.category === 'marathon' || race.category === 'ultra');
const between = (from, to) => NON_STOP.filter((race) => race.type !== 'Por tiempo' && race.distance >= from && race.distance <= to);
const timed = (hours) => NON_STOP.filter((race) => race.type === 'Por tiempo' && seconds(race) === hours * 3600);
const triathlon = (type) => FINISHED.filter((race) => race.category === 'triathlon' && race.type === type && race.time && race.distance);

// Distancias cortas que no tienen ficha propia
const SHORT = [
  { label: '5 km', time: '19:39', where: '2016' },
  { label: '10 km', time: '40:19', where: 'Manacor, 2017' },
  { label: { es: 'Media maratón', en: 'Half marathon' }, time: '1:25:07', where: 'Cala d’Or, 2015' },
];
const RUNNING = [
  [{ es: 'Maratón', en: 'Marathon' }, least(OFFICIAL, seconds)],
  [{ es: '90 km (Comrades)', en: '90 km (Comrades)' }, least(between(90, 90), seconds)],
  [{ es: 'De 100 a 112 km', en: '100 to 112 km' }, least(between(100, 112), secondsPerKm)],
  [{ es: '100 millas', en: '100 miles' }, least(between(160, 162), seconds)],
];
const BY_TIME = [
  [{ es: '6 horas', en: '6 hours' }, most(timed(6), (race) => race.distance)],
  [{ es: '24 horas', en: '24 hours' }, most(timed(24), (race) => race.distance)],
];
const TRIATHLON = [
  ['Sprint', 'Sprint', 'Sprint'],
  ['Olímpico', 'Olímpico', 'Olympic'],
  ['Media distancia', 'Media distancia', 'Half distance'],
  ['Ironman', 'Distancia Ironman', 'Ironman distance'],
].map(([type, es, en]) => [{ es, en }, least(triathlon(type), seconds)]);

const WITH_WEATHER = RACES.filter((race) => race.temperature !== undefined);
const COLDEST = least(WITH_WEATHER, (race) => race.temperature);
const HOTTEST = most(WITH_WEATHER, (race) => race.temperature);
const CLIMB = most(FINISHED.filter((race) => race.elevation), (race) => race.elevation);
const LONGEST = most(NON_STOP, (race) => race.distance);
const LONGEST_TIME = most(NON_STOP, seconds);
const NORTH = most(FINISHED, (race) => race.coordinates.lat);
const SOUTH = least(FINISHED, (race) => race.coordinates.lat);

const inOrder = [...OFFICIAL].sort((a, b) => a.date.localeCompare(b.date));
const CLOSEST = inOrder.slice(1).map((race, index) => ({
  race,
  previous: inOrder[index],
  days: Math.round((Date.parse(race.date) - Date.parse(inOrder[index].date)) / 864e5),
})).reduce((best, item) => (item.days < best.days ? item : best));

// En el gráfico no caben los maratones de más de 5 horas: el Médoc, que se corre de fiesta, y los de montaña
const CHART = OFFICIAL.filter((race) => seconds(race) < 5 * 3600);
const MEDOC = OFFICIAL.find((race) => race.id === 'marathon-du-medoc-2012');

function Records() {
  const { language } = useLanguage();
  const es = language === 'es';
  const name = (race) => localRace(race, language).title;
  const year = (race) => race.date.slice(0, 4);
  const km = (race) => `${formatNumber(race.distance, language, 2)} km`;
  const degrees = (race) => `${formatNumber(race.temperature, language, 1).replace('-', '−')} °C`;
  const latitude = ({ coordinates: { lat } }) =>
    `${formatNumber(Math.abs(lat), language, 1)}° ${lat > 0 ? 'N' : 'S'}`;

  const marks = (title, items) => (
    <div className="bg-surface rounded-lg p-5 md:p-6">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <ul className="focus-list">
        {items.map(({ label, value, detail, race }) => (
          <li key={label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 items-center border-t border-line py-3 first:border-t-0">
            <span>
              <span className="block text-ink">{label}</span>
              {race ? (
                <Link to={`/race/${race.id}`} className="text-sm text-accent-soft hover:text-ink underline underline-offset-4">{detail}</Link>
              ) : (
                <span className="text-sm text-muted">{detail}</span>
              )}
            </span>
            <strong className="text-xl md:text-2xl text-ink tabular-nums">{value}</strong>
          </li>
        ))}
      </ul>
    </div>
  );

  const facts = [
    [COLDEST, es ? 'La más fría' : 'Coldest', degrees(COLDEST), es ? 'a la salida' : 'at the start'],
    [HOTTEST, es ? 'La más calurosa' : 'Hottest', degrees(HOTTEST), es ? 'en la cuarta etapa' : 'on the fourth stage'],
    [CLIMB, es ? 'La de más desnivel' : 'Most climbing', `${formatNumber(CLIMB.elevation, language)} m`, es ? 'de subida' : 'of ascent'],
    [LONGEST, es ? 'La más larga sin parar' : 'Longest non-stop', km(LONGEST), LONGEST.time],
    [LONGEST_TIME, es ? 'Más horas en marcha' : 'Most hours on the move', LONGEST_TIME.time, km(LONGEST_TIME)],
    [NORTH, es ? 'La más al norte' : 'Furthest north', latitude(NORTH), localRace(NORTH, language).place],
    [SOUTH, es ? 'La más al sur' : 'Furthest south', latitude(SOUTH), localRace(SOUTH, language).place],
    [CLOSEST.race, es ? 'Dos maratones más seguidos' : 'Closest marathons', `${CLOSEST.days} ${es ? 'días' : 'days'}`, `${es ? 'después de' : 'after'} ${name(CLOSEST.previous)}`],
  ];

  return (
    <div className="container mx-auto px-4 py-12 space-y-14">
      <header>
        <h1 className="text-3xl font-bold mb-2">{es ? 'Récords y curiosidades' : 'Records and trivia'}</h1>
        <p className="text-muted">
          {es ? `Lo más rápido, lo más largo y lo más raro de mis ${RACES.length} carreras.` : `The fastest, longest and oddest of my ${RACES.length} races.`}
        </p>
      </header>

      <section>
        <h2 className="text-2xl font-bold mb-5">{es ? 'Mejores marcas' : 'Best times'}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {marks(es ? 'Corriendo' : 'Running', [
            ...SHORT.map(({ label, time, where }) => ({ label: label[language] ?? label, value: time, detail: where })),
            ...RUNNING.map(([label, race]) => ({
              label: label[language],
              value: race.time,
              detail: `${name(race)}, ${year(race)}${race.distance > 100 && race.distance < 113 ? ` · ${km(race)}` : ''}`,
              race,
            })),
          ])}
          <div className="space-y-6">
            {marks(es ? 'Kilómetros contra el reloj' : 'Kilometres against the clock', BY_TIME.map(([label, race]) => ({
              label: label[language], value: km(race), detail: `${name(race)}, ${year(race)}`, race,
            })))}
            {marks(es ? 'Triatlón' : 'Triathlon', TRIATHLON.map(([label, race]) => ({
              label: label[language], value: race.time, detail: `${name(race)}, ${year(race)}`, race,
            })))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-5">{es ? 'Curiosidades' : 'Trivia'}</h2>
        <ul className="focus-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {facts.map(([race, label, value, detail]) => (
            <li key={label}>
              <SharedLink to={`/race/${race.id}`} className="group relative flex flex-col justify-end h-64 rounded-lg overflow-hidden p-5">
                {race.image && (
                  <img
                    src={race.image}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: `50% ${race.imagePosition ?? 50}%` }}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
                <span className="relative text-white font-medium">{label}</span>
                <span className="relative text-3xl font-extrabold text-white mt-1">{value}</span>
                <span className="relative text-sm text-white">{detail}</span>
                <span className="relative text-sm text-white font-medium mt-2 underline underline-offset-4">{name(race)}, {year(race)}</span>
              </SharedLink>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          {es
            ? `La temperatura es la de la estación meteorológica más cercana. La tengo de ${WITH_WEATHER.length} carreras: faltan algunas que seguro que competirían, como el Baikal o el Marathon des Sables.`
            : `Temperatures come from the nearest weather station. I have them for ${WITH_WEATHER.length} races; some likely contenders are missing, such as Baikal and the Marathon des Sables.`}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-2">{es ? 'Mi evolución en maratón' : 'My marathon times over the years'}</h2>
        <p className="text-muted mb-5">
          {es
            ? `Cada punto es un maratón oficial; cuanto más abajo, más rápido. Faltan el ${name(MEDOC)} (${MEDOC.time}), que se corre disfrazado y parando a catar vino, y los dos de montaña, El Soplao y Galarleiz.`
            : `Each dot is an official marathon; the lower, the faster. The ${name(MEDOC)} (${MEDOC.time}) is left out: people run it in costume, stopping to taste wine. So are the two mountain marathons, El Soplao and Galarleiz.`}
        </p>
        <MarathonChart races={CHART} />
      </section>
    </div>
  );
}

export default Records;
