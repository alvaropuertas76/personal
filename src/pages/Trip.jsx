import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Lightbox from '../components/Lightbox';
import { Link, SHARED } from '../components/Transitions';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { useLiveData } from '../utils/liveData';
import { RACES, localRace } from '../utils/races';
import { TRIPS_FILE, readTrips } from '../utils/travel';

const TEXT = {
  es: { back: 'Volver a Viajes', missing: 'No encuentro este viaje', seen: 'Lo que vimos', race: 'La carrera de este viaje', photos: 'Fotos', enlarge: 'Ampliar', days: (n) => `${n} días` },
  en: { back: 'Back to Travel', missing: 'I cannot find this trip', seen: 'What we saw', race: 'The race on this trip', photos: 'Photos', enlarge: 'Enlarge', days: (n) => `${n} days` },
};

/** Un viaje: la historia, lo que vimos y las fotos. */
function Trip() {
  const { id } = useParams();
  const { language } = useLanguage();
  const text = TEXT[language];
  const { data, loading } = useLiveData(TRIPS_FILE);
  const [opened, setOpened] = useState(null);

  const trip = readTrips(data, language).find((one) => one.id === id);
  const title = trip?.title;

  useEffect(() => {
    if (title) document.title = `${title} | Álvaro Puertas Puñal`;
  }, [title]);

  const back = <Link to="/travel" className="text-accent-soft underline underline-offset-4 hover:text-ink">{text.back}</Link>;
  if (!trip) {
    return (
      <div className="container mx-auto px-4 py-12 min-h-[60vh]">
        {!loading && <h1 className="text-3xl font-bold mb-4">{text.missing}</h1>}
        {back}
      </div>
    );
  }

  const races = RACES.filter((race) => trip.races.includes(race.id)).map((race) => localRace(race, language));
  const [cover, ...rest] = trip.photos;
  const zoom = (photo, index, className, style) => (
    <button type="button" onClick={() => setOpened(index)} aria-label={`${text.enlarge}: ${photo.caption}`} style={style} className="block w-full rounded-lg overflow-hidden bg-deep cursor-zoom-in">
      <img src={photo.url} alt={photo.caption} loading={index ? 'lazy' : undefined} className={`w-full object-cover ${className}`} style={{ objectPosition: photo.position }} />
    </button>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {back}
      {cover && <div className="mt-5">{zoom(cover, 0, 'h-64 md:h-[28rem]', SHARED)}</div>}
      <p className="mt-6 text-accent-soft">{[trip.countries, trip.date, trip.days && text.days(trip.days)].filter(Boolean).join(' · ')}</p>
      <h1 className="mt-1 text-3xl md:text-5xl font-bold">{trip.title}</h1>
      {(trip.paragraphs.length ? trip.paragraphs : [trip.summary]).filter(Boolean).map((paragraph) => (
        <p key={paragraph} className="mt-5 text-lg max-w-3xl">{paragraph}</p>
      ))}
      {races.map((race) => (
        <p key={race.id} className="mt-5 text-lg">
          {text.race}: <Link to={`/race/${race.id}`} className="text-accent-soft underline underline-offset-4 hover:text-ink">{race.title}</Link>
        </p>
      ))}
      {trip.seen.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-4">{text.seen}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {trip.seen.map((item) => (
              <li key={item.name} className="py-3 border-b border-line">
                <strong className="text-ink">{item.name}</strong>
                {item.note && <span className="block">{item.note}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
      {rest.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-4">{text.photos}</h2>
          <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {rest.map((photo, index) => <li key={photo.url}>{zoom(photo, index + 1, 'aspect-[4/3]')}</li>)}
          </ul>
        </section>
      )}
      {opened !== null && <Lightbox photos={trip.photos} start={opened} onClose={() => setOpened(null)} />}
    </div>
  );
}

export default Trip;
