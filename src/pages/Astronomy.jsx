import { useState } from 'react';
import { SharedBox, Link } from '../components/Transitions';
import MessierChallenge from '../components/MessierChallenge';
import { PHOTO_FILE, TYPE_NAMES, readPhotos } from '../utils/astronomy';
import { crossfade } from '../utils/crossfade';
import { useLiveData } from '../utils/liveData';
import { useLanguage } from '../translations/LanguageContext.jsx';

const TEXT = {
  es: {
    section: 'Otros hobbies', title: 'Astronomía',
    intro: 'Cuando no corro, miro hacia arriba. Fotografío nebulosas, galaxias y cúmulos de estrellas con un telescopio Seestar S50.',
    gallery: 'Galería', all: 'Todo', filter: 'Filtrar', soon: 'Estoy eligiendo las primeras fotos. Muy pronto estarán aquí.',
    gear: 'El telescopio: Seestar S50',
    gearText: 'Es un telescopio pequeño con la cámara dentro. Se maneja desde el móvil: busca el objeto, lo sigue y va sumando fotos cortas hasta que aparece lo que a simple vista no se ve.',
    specs: [['Apertura', '50 mm'], ['Distancia focal', '250 mm (f/5)'], ['Sensor', 'Sony IMX462'], ['Peso', '2,5 kg']],
  },
  en: {
    section: 'Other hobbies', title: 'Astronomy',
    intro: 'When I am not running, I look up. I photograph nebulae, galaxies and star clusters with a Seestar S50 telescope.',
    gallery: 'Gallery', all: 'All', filter: 'Filter', soon: 'I am choosing the first photos. They will be here very soon.',
    gear: 'The telescope: Seestar S50',
    gearText: 'It is a small telescope with the camera built in. You control it from your phone: it finds the object, follows it and keeps adding short exposures until things the eye cannot see appear.',
    specs: [['Aperture', '50 mm'], ['Focal length', '250 mm (f/5)'], ['Sensor', 'Sony IMX462'], ['Weight', '2.5 kg']],
  },
};

function Astronomy() {
  const { language } = useLanguage();
  const text = TEXT[language];
  const { data, loading } = useLiveData(PHOTO_FILE);
  const [filter, setFilter] = useState('all');

  const photos = readPhotos(data, language);
  const cover = photos.find((photo) => photo.cover) ?? photos[0];
  const types = Object.keys(TYPE_NAMES).filter((type) => photos.some((photo) => photo.type === type));
  const shown = photos.filter((photo) => filter === 'all' || photo.type === filter);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className={cover ? 'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center' : ''}>
        <div>
          <p className="text-accent-soft mb-2">{text.section}</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{text.title}</h1>
          <p className="text-lg max-w-xl">{text.intro}</p>
        </div>
        {cover && (
          <Link to={`/astronomy/${cover.id}`} className="block">
            <img src={cover.url} alt={cover.name} className="w-full aspect-[8/5] object-cover rounded-lg bg-deep" />
            <p className="mt-3 text-muted">{[cover.name, cover.date, cover.exposure].filter(Boolean).join(' · ')}</p>
          </Link>
        )}
      </div>

      <section className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <h2 className="text-2xl font-bold">{text.gallery}</h2>
          {types.length > 1 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label={text.filter}>
              {['all', ...types].map((type) => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={filter === type}
                  onClick={() => crossfade(() => setFilter(type))}
                  className={`px-4 py-2 rounded-full border whitespace-nowrap ${filter === type ? 'bg-accent-strong border-accent-strong text-white' : 'border-line text-soft hover:border-accent'}`}
                >
                  {type === 'all' ? text.all : TYPE_NAMES[type].plural[language]}
                </button>
              ))}
            </div>
          )}
        </div>
        {!photos.length && !loading && <p className="text-lg">{text.soon}</p>}
        <ul className="focus-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shown.map((photo) => (
            <li key={photo.id}>
              <Link to={`/astronomy/${photo.id}`} className="group block h-full rounded-lg overflow-hidden bg-surface">
                <SharedBox to={`/astronomy/${photo.id}`} className="overflow-hidden">
                  <img src={photo.url} alt="" loading="lazy" className="w-full aspect-[4/3] object-cover bg-deep" />
                </SharedBox>
                <div className="p-5">
                  <h3 className="text-xl font-bold group-hover:text-accent-soft">{photo.name}</h3>
                  <p className="mt-1 text-muted">{[photo.code, photo.constellation].filter(Boolean).join(' · ')}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <MessierChallenge photos={photos} />

      <section className="mt-14">
        <h2 className="text-2xl font-bold mb-3">{text.gear}</h2>
        <p className="max-w-3xl">{text.gearText}</p>
        <dl className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {text.specs.map(([label, value]) => (
            <div key={label} className="rounded-lg bg-surface p-5">
              <dt className="text-muted">{label}</dt>
              <dd className="mt-1 text-xl font-bold text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

export default Astronomy;
