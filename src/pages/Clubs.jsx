import { useState } from 'react';
import { Link } from '../components/Transitions';
import Lightbox from '../components/Lightbox';
import { CLUBS } from '../data/clubs';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { RACES, localRace } from '../utils/races';

const TEXT = {
  es: {
    title: 'Mis clubes',
    intro: 'Los equipos con los que he corrido y competido en triatlón.',
    running: 'Atletismo', triathlon: 'Triatlón',
    current: 'Mi club actual', races: 'Carreras con el club', website: 'Visitar el club', photo: 'Ampliar la foto',
  },
  en: {
    title: 'My clubs',
    intro: 'The teams I have run and raced triathlons with.',
    running: 'Running', triathlon: 'Triathlon',
    current: 'My current club', races: 'Races with the club', website: 'Visit the club', photo: 'Enlarge the photo',
  },
};

/** Clubes de atletismo y de triatlón. Los datos están en src/data/clubs.js. */
function Clubs() {
  const { language } = useLanguage();
  const text = TEXT[language];
  const [opened, setOpened] = useState(null);

  const card = (club) => {
    const races = (club.races ?? []).map((id) => RACES.find((race) => race.id === id)).filter(Boolean);
    const photos = (club.photos ?? []).map((photo) => ({ url: photo.url, caption: photo.caption?.[language] ?? club.name }));
    return (
      <li key={club.id} className={`flex flex-col rounded-lg bg-surface overflow-hidden ${club.current ? 'ring-2 ring-accent' : ''}`}>
        <div className="h-44 flex items-center justify-center bg-raised" style={{ backgroundColor: club.background }}>
          {club.logo
            ? <img src={club.logo} alt={`Logo: ${club.name}`} loading="lazy" className="h-36 max-w-[80%] object-contain" />
            : <span aria-hidden="true" className="w-28 h-28 rounded-full border-2 border-line flex items-center justify-center text-4xl font-extrabold text-muted">{club.initials}</span>}
        </div>
        <div className="p-5 flex flex-col flex-grow">
          {club.current && <p className="text-sm font-semibold text-accent-soft mb-1">{text.current}</p>}
          <h3 className="text-xl font-bold">{club.name}</h3>
          <p className="text-muted empty:hidden">{[club.place, club.years].filter(Boolean).join(' · ')}</p>
          {club.text && <p className="mt-3">{club.text[language]}</p>}
          {races.length > 0 && (
            <div className="mt-4">
              <h4 className="text-sm font-semibold text-soft">{text.races}</h4>
              <ul className="mt-1 space-y-1">
                {races.map((race) => (
                  <li key={race.id}>
                    <Link to={`/race/${race.id}`} className="text-accent-soft underline underline-offset-4 hover:text-ink">
                      {localRace(race, language).title} {race.date.slice(0, 4)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {photos.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-2">
              {photos.map((photo, index) => (
                <button key={photo.url} type="button" onClick={() => setOpened({ photos, start: index })} aria-label={`${text.photo}: ${photo.caption}`} className="cursor-zoom-in">
                  <img src={photo.url} alt="" loading="lazy" className="w-full h-20 object-cover rounded" />
                </button>
              ))}
            </div>
          )}
          {club.website && (
            <p className="mt-auto pt-5">
              <a href={club.website} target="_blank" rel="noopener noreferrer" className="font-medium text-soft underline underline-offset-4 hover:text-ink">
                {text.website}<span className="sr-only">: {club.name}</span>
              </a>
            </p>
          )}
        </div>
      </li>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-3">{text.title}</h1>
      <p className="text-lg max-w-3xl">{text.intro}</p>
      {Object.entries(CLUBS).map(([sport, clubs]) => (
        <section key={sport} className="mt-12">
          <h2 className="text-2xl font-bold mb-4">{text[sport]}</h2>
          <ul className="focus-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{clubs.map(card)}</ul>
        </section>
      ))}
      {opened && <Lightbox photos={opened.photos} start={opened.start} onClose={() => setOpened(null)} />}
    </div>
  );
}

export default Clubs;
