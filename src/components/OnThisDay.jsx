import { SharedLink } from './Transitions';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { RACES, formatDate, formatNumber, isFinished, localRace } from '../utils/races';

const LIMIT = 15; // días de margen si hoy no hay aniversario

/** Días entre el aniversario más cercano de una carrera y hoy (negativo: ya pasó). */
const distance = (date, today) =>
  [-1, 0, 1]
    .map((shift) => Math.round((new Date(today.getFullYear() + shift, Number(date.slice(5, 7)) - 1, Number(date.slice(8))) - today) / 864e5))
    .reduce((near, days) => (Math.abs(days) < Math.abs(near) ? days : near));

function OnThisDay() {
  const { language } = useLanguage();
  const es = language === 'es';
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const near = RACES.filter((race) => today - new Date(race.date) > 300 * 864e5)
    .map((race) => ({ race: localRace(race, language), days: distance(race.date, today) }))
    .filter(({ days }) => Math.abs(days) <= LIMIT)
    .sort((a, b) => Math.abs(a.days) - Math.abs(b.days) || b.race.date.localeCompare(a.race.date));
  const exact = near.filter(({ days }) => days === 0);
  const shown = (exact.length ? exact : near).slice(0, 3);
  if (!shown.length) return null;

  return (
    <section className="py-16 bg-page">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          {exact.length ? (es ? 'Un día como hoy' : 'On this day') : es ? 'Por estas fechas, otros años' : 'Around this time in other years'}
        </h2>
        <ul className={`focus-list grid grid-cols-1 gap-5 mx-auto ${['max-w-md', 'sm:grid-cols-2 max-w-3xl', 'sm:grid-cols-2 lg:grid-cols-3'][shown.length - 1]}`}>
          {shown.map(({ race }) => (
            <li key={race.id}>
              <SharedLink to={`/race/${race.id}`} className="group relative flex flex-col justify-end h-72 rounded-lg overflow-hidden p-5 bg-surface">
                {race.image && (
                  <img src={race.image} alt="" loading="lazy" style={{ objectPosition: `50% ${race.imagePosition ?? 50}%` }} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                <span className="relative text-white">
                  <span className="block">{formatDate(race.date, language)}</span>
                  <strong className="block text-2xl mt-1">{race.title}</strong>
                  <span className="block mt-1">
                    {[race.distance && `${formatNumber(race.distance, language, 3)} km`, isFinished(race) ? race.time : es ? 'No terminada' : 'Did not finish'].filter(Boolean).join(' · ')}
                  </span>
                </span>
              </SharedLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default OnThisDay;
