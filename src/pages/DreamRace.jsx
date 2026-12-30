import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link, SHARED } from '../components/Transitions';
import Lightbox from '../components/Lightbox';
import MapSection from '../components/MapSection';
import { DREAM_RACES } from '../data/dreamRaces';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { RACES } from '../utils/races';
import NotFound from './NotFound';

function DreamRace() {
  const { id } = useParams();
  const { language } = useLanguage();
  const es = language === 'es';
  const [opened, setOpened] = useState(null);
  const position = DREAM_RACES.findIndex((item) => item.id === id);
  const race = DREAM_RACES[position];

  if (!race) return <NotFound />;

  const [cover] = race.photos;
  const raced = RACES.find((item) => item.id === race.raced);
  const upcoming = race.next && new Date(`${race.next.date}T23:59:59`) >= new Date();
  const figures = [
    [es ? 'Distancia' : 'Distance', race.distance[language]],
    ...race.facts.map(([label, value]) => [label[language], value[language]]),
  ];
  const following = DREAM_RACES[(position + 1) % DREAM_RACES.length];

  return (
    <article>
      <div style={SHARED} className="relative h-80 md:h-[28rem] overflow-hidden">
        <img src={cover.url} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-page via-page/60 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 container mx-auto px-4 pb-8">
          <p className="text-accent-soft font-medium mb-2">{es ? 'Carrera soñada' : 'Dream race'}</p>
          <h1 className="text-3xl md:text-5xl font-bold">{race.title}</h1>
          <p className="text-soft mt-3 text-lg">{race.place[language]}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-10">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {figures.map(([label, value]) => (
            <div key={label} className="bg-surface rounded-lg p-5 flex flex-col">
              <dt className="text-muted text-sm">{label}</dt>
              <dd className="text-xl md:text-2xl font-bold text-ink mt-1">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="text-xl text-ink max-w-3xl">{race.summary[language]}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <section>
            <h2 className="text-2xl font-bold mb-4">{es ? 'Historia' : 'History'}</h2>
            <div className="space-y-4 text-soft">
              {race.history[language].map((text) => <p key={text}>{text}</p>)}
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-4">{es ? 'Cómo es' : 'What it is like'}</h2>
            <ul className="list-disc pl-5 space-y-3 text-soft marker:text-accent-soft">
              {race.features[language].map((text) => <li key={text}>{text}</li>)}
            </ul>
          </section>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 bg-surface rounded-lg p-5">
          {upcoming && (
            <p>
              <span className="text-muted">{es ? 'Próxima edición: ' : 'Next edition: '}</span>
              <strong className="text-ink">{race.next[language]}</strong>
            </p>
          )}
          <a href={race.website} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-soft underline underline-offset-4">
            {es ? 'Web de la carrera' : 'Race website'}
          </a>
          {raced && (
            <Link to={`/race/${raced.id}`} className="font-medium text-accent-soft underline underline-offset-4">
              {es ? `Ya corrí la ${raced.title}` : `I have already run ${raced.title}`}
            </Link>
          )}
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-4">{es ? 'El escenario' : 'The setting'}</h2>
          <div className="focus-list grid grid-cols-1 md:grid-cols-3 gap-4">
            {race.photos.map((photo, index) => (
              <figure key={photo.url} className="bg-surface rounded-lg overflow-hidden">
                <button type="button" onClick={() => setOpened(index)} aria-label={`${es ? 'Ampliar' : 'Enlarge'}: ${photo[language]}`} className="block w-full cursor-zoom-in">
                  <img
                    src={photo.url}
                    alt=""
                    className="w-full h-64 object-cover"
                    style={{ objectPosition: photo.position }}
                    loading="lazy"
                  />
                </button>
                <figcaption className="p-4 text-sm">
                  <span className="block text-soft">{photo[language]}</span>
                  <a href={photo.source} target="_blank" rel="noopener noreferrer" className="block mt-1 text-muted hover:text-ink underline underline-offset-2">
                    {es ? 'Foto' : 'Photo'}: {photo.author}, {photo.license[language] ?? photo.license}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">{es ? 'Dónde se sale' : 'Where it starts'}</h2>
          <MapSection key={race.id} coordinates={race.coordinates} title={race.title} />
        </section>

        <nav className="flex flex-wrap justify-between gap-4 border-t border-line pt-6">
          <Link to="/next-challenges?tab=wishlist" className="text-soft hover:text-ink">
            ← {es ? 'Carreras soñadas' : 'Race wishlist'}
          </Link>
          <Link to={`/dream-race/${following.id}`} className="text-accent-soft hover:text-ink">{following.title} →</Link>
        </nav>
      </div>
      {opened !== null && (
        <Lightbox
          photos={race.photos.map((photo) => ({
            url: photo.url,
            caption: photo[language],
            credit: `${photo.author}, ${photo.license[language] ?? photo.license}`,
          }))}
          start={opened}
          onClose={() => setOpened(null)}
        />
      )}
    </article>
  );
}

export default DreamRace;
