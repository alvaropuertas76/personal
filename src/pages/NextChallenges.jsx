import { useState } from 'react';
import TrainingPlan from '../components/TrainingPlan';
import schedule from '../data/schedule.json';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { formatDate, localEvent } from '../utils/races';

const WISHLIST = [
  { title: 'UTMB', place: 'Chamonix, Francia', placeEn: 'Chamonix, France', distance: '170 km' },
  { title: 'Badwater 135', place: 'Death Valley, Estados Unidos', placeEn: 'Death Valley, United States', distance: '217 km' },
  { title: 'Western States 100', place: 'California, Estados Unidos', placeEn: 'California, United States', distance: '161 km' },
  { title: 'Spartathlon', place: 'Atenas – Esparta, Grecia', placeEn: 'Athens – Sparta, Greece', distance: '246 km' },
];

const YEARS = [...new Set(schedule.races.map((race) => race.start.slice(0, 4)))];
const SEASONS = YEARS.length > 1 ? `${YEARS[0]}–${YEARS.at(-1)}` : YEARS[0];

const daysTo = (iso) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((new Date(`${iso}T00:00:00`) - today) / 864e5);
};

function NextChallenges() {
  const [tab, setTab] = useState('schedule');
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
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'schedule' && (
        <div className="space-y-12 animate-fade-in">
          {YEARS.map((year) => (
          <section key={year}>
          <h2 className="text-2xl font-bold mb-5">{year}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              <p className="mb-6">{race[es ? 'es' : 'en']}</p>
              <a href={race.website} target="_blank" rel="noopener noreferrer" className={`mt-auto font-medium underline underline-offset-4 ${race.goal ? 'text-white' : 'text-accent-soft'}`}>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-in">
          {WISHLIST.map((race) => localEvent(race, language)).map((race) => (
            <article key={race.title} className="bg-surface rounded-lg p-6">
              <h2 className="text-xl font-bold">{race.title}</h2>
              <p className="text-muted">{race.place}</p>
              <p className="text-3xl font-extrabold text-ink mt-4">{race.distance}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default NextChallenges;
