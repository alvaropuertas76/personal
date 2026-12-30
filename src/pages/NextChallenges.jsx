import { useSearchParams } from 'react-router-dom';
import { Link, SharedLink } from '../components/Transitions';
import AddToCalendar from '../components/AddToCalendar';
import TrainingPlan from '../components/TrainingPlan';
import { DREAM_RACES } from '../data/dreamRaces';
import schedule from '../data/schedule.json';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { NEXT_GOAL, daysTo } from '../utils/nextGoal';
import { formatDate, localEvent } from '../utils/races';

const YEARS = [...new Set(schedule.races.map((race) => race.start.slice(0, 4)))];
const SEASONS = YEARS.length > 1 ? `${YEARS[0]}–${YEARS.at(-1)}` : YEARS[0];

function NextChallenges() {
  const [params, setParams] = useSearchParams();
  const tab = ['training', 'wishlist'].includes(params.get('tab')) ? params.get('tab') : 'schedule';
  const { language } = useLanguage();
  const es = language === 'es';

  const tabs = [
    ['schedule', es ? `Calendario ${SEASONS}` : `${SEASONS} race schedule`],
    ['training', es ? 'Entrenamiento' : 'Training targets'],
    ['wishlist', es ? 'Carreras soñadas' : 'Race wishlist'],
  ];

  const countdown = (race) => {
    const left = daysTo(race.start);
    if (left > 1) return es ? `Faltan ${left} días` : `${left} days to go`;
    if (left === 1) return es ? 'Falta 1 día' : '1 day to go';
    if (left === 0) return es ? 'Empieza hoy' : 'Starts today';
    return daysTo(race.end ?? race.start) >= 0 ? (es ? 'En marcha' : 'Under way') : es ? 'Ya disputada' : 'Finished';
  };

  const dates = ({ start, end }) =>
    end
      ? `${Number(start.slice(8))}–${formatDate(end, language)}`
      : formatDate(start, language);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">{es ? 'Próximos retos' : 'Next challenges'}</h1>
      <p className="text-muted mb-8">
        {es ? 'Hacia dónde voy y cómo me estoy preparando.' : 'Where I am heading and how I am preparing for it.'}
      </p>

      <div className="border-b border-line mb-8 flex gap-6 overflow-x-auto" role="tablist">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={tab === key}
            className={`py-4 border-b-2 font-medium whitespace-nowrap ${
              tab === key ? 'border-accent text-accent-soft' : 'border-transparent text-muted hover:text-ink'
            }`}
            onClick={() => setParams(key === 'schedule' ? {} : { tab: key }, { replace: true, viewTransition: true })}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'schedule' && (
        <div className="space-y-12">
          <div className="-mb-4 flex flex-wrap items-start gap-x-10 gap-y-4">
            <AddToCalendar />
            <Link to="/majors-and-deserts" className="font-medium text-accent-soft underline underline-offset-4">
              {es ? 'Los seis Majors y los cuatro desiertos' : 'The six Majors and the four deserts'}
            </Link>
          </div>
          {YEARS.map((year) => (
          <section key={year}>
          <h2 className="text-2xl font-bold mb-5">{year}</h2>
          <div className="focus-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schedule.races.filter((race) => race.start.startsWith(year)).map((race) => localEvent(race, language)).map((race) => (
            <article key={race.title} className={`rounded-lg p-6 flex flex-col ${race.goal ? 'bg-accent-strong text-white' : 'bg-surface'}`}>
              <p className={`text-sm font-semibold ${race.goal ? 'text-white' : 'text-accent-soft'}`}>
                {countdown(race)}{race.goal && (es ? ' · Objetivo del año' : ' · Goal of the year')}
              </p>
              <h3 className="text-2xl font-bold mt-2">{race.title}</h3>
              <p className={`mt-2 ${race.goal ? 'text-white' : 'text-muted'}`}>
                {dates(race)}{race.tentative && (es ? ' (puede cambiar)' : ' (subject to change)')}<br />{race.place}
              </p>
              <p className="text-4xl font-extrabold text-ink my-5">{race.distance}</p>
              <p className="mb-6 flex-grow">{race[es ? 'es' : 'en']}</p>
              {race.start === NEXT_GOAL?.start && (
                <Link to="/next-goal" className="mb-3 self-start px-5 py-2.5 rounded-lg bg-white text-accent-strong font-semibold hover:bg-orange-50">
                  {es ? 'Cómo va la preparación' : 'How training is going'}
                </Link>
              )}
              {race.live && (
                <Link to="/live" className={`mb-2 self-start font-medium underline underline-offset-4 ${race.goal ? 'text-white' : 'text-accent-soft'}`}>
                  {es ? 'Cómo seguirme en directo' : 'How to follow me live'}
                </Link>
              )}
              <div className="mb-2"><AddToCalendar race={schedule.races.find((item) => item.start === race.start)} light={race.goal} /></div>
              <a href={race.website} target="_blank" rel="noopener noreferrer" className={`font-medium underline underline-offset-4 ${race.goal ? 'text-white' : 'text-accent-soft'}`}>
                {es ? 'Web de la carrera' : 'Race website'}
              </a>
            </article>
          ))}
          </div>
          </section>
          ))}
        </div>
      )}

      {tab === 'training' && <TrainingPlan />}

      {tab === 'wishlist' && (
        <div className="focus-list grid grid-cols-1 md:grid-cols-2 gap-6">
          {DREAM_RACES.map((race, index) => (
            <SharedLink
              key={race.id}
              to={`/dream-race/${race.id}`}
              className={`group relative h-80 rounded-lg overflow-hidden flex items-end ${index === 0 ? 'md:col-span-2' : ''}`}
            >
              <img
                src={race.photos[0].url}
                alt=""
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
              <span className="relative block p-6 text-white">
                <span className="block text-3xl font-extrabold">{race.distance[language]}</span>
                <span className="block text-2xl font-bold mt-1">{race.title}</span>
                <span className="block">{race.place[language]}</span>
                <span className="block mt-2 max-w-xl">{race.summary[language]}</span>
                <span className="block mt-3 font-medium underline underline-offset-4">{es ? 'Ver la ficha' : 'See more'}</span>
              </span>
            </SharedLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default NextChallenges;
