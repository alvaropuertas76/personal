import { useState } from 'react';
import Lightbox from '../components/Lightbox';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { liveUrl, useLiveData } from '../utils/liveData';
import { localField, looseDate } from '../utils/travel';

/**
 * Los años de competición en moto. Se leen de motos.json, en la rama "datos". Las fotos están en la carpeta motos/:
 * { "texto": "párrafos separados por una línea en blanco", "textoEn": "...",
 *   "carreras": [{ "fecha": "2004-05-16" (o "2004"), "nombre": "...", "nombreEn": "...", "circuito": "...", "categoria": "...", "moto": "...", "resultado": "3.º", "resultadoEn": "3rd", "nota": "...", "notaEn": "..." }],
 *   "motos": [{ "nombre": "...", "anos": "2003-2005", "anosEn": "...", "nota": "...", "notaEn": "...", "actual": true, "fotos": [{ "foto": "...", "pie": "...", "pieEn": "..." }] }],   En orden, de la primera a la actual.
 *   "fotos": [{ "foto": "...", "pie": "...", "pieEn": "...", "encuadre": "top" (qué parte se ve en la miniatura) }] }     La primera foto es la portada.
 */
const TEXT = {
  es: {
    section: 'Otros hobbies', title: 'Motociclismo', intro: 'Hace años competí en moto.',
    soon: 'Muy pronto contaré aquí aquellos años: las carreras, los circuitos y las motos.',
    races: 'Las carreras', bikes: 'Mis motos', photos: 'Fotos', enlarge: 'Ampliar',
  },
  en: {
    section: 'Other hobbies', title: 'Motorcycling', intro: 'Years ago I raced motorcycles.',
    soon: 'I will soon write about those years here: the races, the circuits and the bikes.',
    races: 'The races', bikes: 'My bikes', photos: 'Photos', enlarge: 'Enlarge',
  },
};

function Motorcycling() {
  const { language } = useLanguage();
  const text = TEXT[language];
  const { data, loading } = useLiveData('motos.json');
  const [opened, setOpened] = useState(null);

  const pick = (item, field) => localField(item, field, language);
  const story = (pick(data ?? {}, 'texto') ?? '').split(/\n\s*\n/).filter(Boolean);
  // Si solo se sabe el año, la carrera va al final de ese año
  const order = (race) => race.fecha.padEnd(10, '9');
  const races = [...(data?.carreras ?? [])].sort((a, b) => order(a).localeCompare(order(b)));
  const bikes = data?.motos ?? [];
  const photos = (data?.fotos ?? []).map((item) => ({ url: liveUrl(`motos/${item.foto}`), caption: pick(item, 'pie') ?? text.title, position: item.encuadre }));
  const empty = !story.length && !races.length && !bikes.length && !photos.length;

  const zoom = (index, className) => (
    <button type="button" onClick={() => setOpened(index)} aria-label={`${text.enlarge}: ${photos[index].caption}`} className="block w-full rounded-lg overflow-hidden bg-deep cursor-zoom-in">
      <img src={photos[index].url} alt={photos[index].caption} loading={index ? 'lazy' : undefined} className={`w-full object-cover ${className}`} style={{ objectPosition: photos[index].position }} />
    </button>
  );

  return (
    <div className={`container mx-auto px-4 py-12 ${empty ? 'min-h-[60vh]' : ''}`}>
      <div className={photos.length ? 'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center' : ''}>
        <div>
          <p className="text-accent-soft mb-2">{text.section}</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{text.title}</h1>
          <p className="text-lg max-w-xl">{text.intro}</p>
          {empty && !loading && <p className="mt-3 text-lg max-w-xl">{text.soon}</p>}
          {story.map((paragraph) => <p key={paragraph} className="mt-4 text-lg max-w-xl">{paragraph}</p>)}
        </div>
        {photos.length > 0 && zoom(0, 'aspect-[4/3]')}
      </div>

      {races.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold mb-4">{text.races}</h2>
          <ul>
            {races.map((race) => (
              <li key={`${race.fecha}${race.nombre}`} className="grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[11rem_minmax(0,1fr)_auto] gap-x-6 py-4 border-b border-line">
                <span className="text-muted col-span-2 md:col-span-1">{looseDate(race.fecha, language)}</span>
                <span>
                  <strong className="text-lg text-ink">{pick(race, 'nombre')}</strong>
                  <span className="block text-muted">{[race.circuito, race.categoria, race.moto].filter(Boolean).join(' · ')}</span>
                  {race.nota && <span className="block mt-1">{pick(race, 'nota')}</span>}
                </span>
                <span className="text-xl font-bold text-accent-soft">{pick(race, 'resultado')}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {bikes.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold mb-4">{text.bikes}</h2>
          <ol className="ml-2 border-l-2 border-line">
            {bikes.map((bike) => (
              <li key={bike.nombre} className="relative pl-7 md:pl-10 pb-10 last:pb-0">
                <span aria-hidden="true" className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-accent ${bike.actual ? 'bg-accent' : 'bg-page'}`} />
                <p className="text-accent-soft">{pick(bike, 'anos')}</p>
                <h3 className="text-xl font-bold">{bike.nombre}</h3>
                {bike.nota && <p className="mt-1 max-w-2xl">{pick(bike, 'nota')}</p>}
                {bike.fotos?.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
                    {bike.fotos.map((photo) => (
                      <figure key={photo.foto}>
                        <img src={liveUrl(`motos/${photo.foto}`)} alt={pick(photo, 'pie') ?? bike.nombre} loading="lazy" className="w-full aspect-[4/3] object-cover rounded-lg bg-deep" />
                        {photo.pie && <figcaption className="mt-1 text-sm text-muted">{pick(photo, 'pie')}</figcaption>}
                      </figure>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      {photos.length > 1 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold mb-4">{text.photos}</h2>
          <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {photos.slice(1).map((photo, index) => <li key={photo.url}>{zoom(index + 1, 'aspect-[4/3]')}</li>)}
          </ul>
        </section>
      )}
      {opened !== null && <Lightbox photos={photos} start={opened} onClose={() => setOpened(null)} />}
    </div>
  );
}

export default Motorcycling;
