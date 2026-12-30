import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Lightbox from '../components/Lightbox';
import { Link, SHARED } from '../components/Transitions';
import { PHOTO_FILE, TYPE_NAMES, readPhotos } from '../utils/astronomy';
import { useLiveData } from '../utils/liveData';
import { useLanguage } from '../translations/LanguageContext.jsx';

const TEXT = {
  es: { back: 'Volver a Astronomía', enlarge: 'Ampliar', previous: 'Anterior', next: 'Siguiente', missing: 'No encuentro esta foto', type: 'Tipo', constellation: 'Constelación', distance: 'Distancia', date: 'Fecha', exposure: 'Exposición', telescope: 'Telescopio' },
  en: { back: 'Back to Astronomy', enlarge: 'Enlarge', previous: 'Previous', next: 'Next', missing: 'I cannot find this photo', type: 'Type', constellation: 'Constellation', distance: 'Distance', date: 'Date', exposure: 'Exposure', telescope: 'Telescope' },
};

/** Ficha de una foto del cielo. */
function AstroPhoto() {
  const { id } = useParams();
  const { language } = useLanguage();
  const text = TEXT[language];
  const { data, loading } = useLiveData(PHOTO_FILE);
  const [opened, setOpened] = useState(false);

  const photos = readPhotos(data, language);
  const index = photos.findIndex((photo) => photo.id === id);
  const photo = photos[index];
  const name = photo?.name;

  useEffect(() => {
    if (name) document.title = `${name} | Álvaro Puertas Puñal`;
  }, [name]);

  const back = <Link to="/astronomy" className="text-accent-soft underline underline-offset-4 hover:text-ink">{text.back}</Link>;
  if (!photo) {
    return (
      <div className="container mx-auto px-4 py-12 min-h-[60vh]">
        {!loading && <h1 className="text-3xl font-bold mb-4">{text.missing}</h1>}
        {back}
      </div>
    );
  }

  const facts = [
    ['type', TYPE_NAMES[photo.type][language]], ['constellation', photo.constellation], ['distance', photo.distance],
    ['date', photo.date], ['exposure', photo.exposure], ['telescope', 'Seestar S50'],
  ].filter(([, value]) => value);
  const step = (other, label) => other && (
    <Link to={`/astronomy/${other.id}`} className="text-accent-soft underline underline-offset-4 hover:text-ink">{label}: {other.name}</Link>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {back}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_22rem] gap-8 lg:gap-10 items-start">
        <button type="button" onClick={() => setOpened(true)} aria-label={`${text.enlarge}: ${photo.name}`} style={SHARED} className="block w-full rounded-lg overflow-hidden bg-deep cursor-zoom-in">
          <img src={photo.url} alt={photo.name} className="w-full max-h-[80vh] object-contain" />
        </button>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">{photo.name}</h1>
          {photo.code && <p className="mt-1 text-lg text-muted">{photo.code}</p>}
          {photo.note && <p className="mt-4">{photo.note}</p>}
          <dl className="mt-5">
            {facts.map(([key, value]) => (
              <div key={key} className="flex justify-between gap-4 py-3 border-b border-line">
                <dt className="text-muted">{text[key]}</dt>
                <dd className="text-ink text-right">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex flex-col gap-3">
            {step(photos[index - 1], text.previous)}
            {step(photos[index + 1], text.next)}
          </p>
        </div>
      </div>
      {opened && <Lightbox photos={photos.map((one) => ({ url: one.url, caption: [one.name, one.code].filter(Boolean).join(' · ') }))} start={index} onClose={() => setOpened(false)} />}
    </div>
  );
}

export default AstroPhoto;
