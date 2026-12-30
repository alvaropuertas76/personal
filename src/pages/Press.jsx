import { useState } from 'react';
import { Link } from '../components/Transitions';
import Lightbox from '../components/Lightbox';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { liveUrl, useLiveData } from '../utils/liveData';
import { RACES, formatDate, localRace } from '../utils/races';

/**
 * Entrevistas, reportajes y artículos. Se leen de prensa.json, en la rama "datos".
 * Las fotos y los audios están allí en la carpeta prensa/:
 * [{ "tipo": "radio" | "articulo" | "reportaje", "medio": "...", "titulo": "...", "tituloEn": "...", "fecha": "2022-04-10" (o "2022-04", o "2022"),
 *    "enlace": "https://...", "audio": "ser.mp3", "fotos": ["pagina-1.jpg"], "nota": "...", "notaEn": "...", "carrera": "mds-2022" }]
 */
const SECTIONS = [
  { type: 'radio', es: 'Entrevistas en la radio', en: 'Radio interviews' },
  { type: 'articulo', es: 'Artículos que he escrito', en: 'Articles I have written' },
  { type: 'reportaje', es: 'Reportajes sobre mí', en: 'Features about me' },
];

const TEXT = {
  es: {
    title: 'Prensa y radio',
    intro: 'Me han entrevistado en la Cadena SER, he salido en periódicos y revistas, y he escrito reportajes de carreras para Planeta Running.',
    listen: 'Escuchar', read: 'Leer', race: 'Ver la carrera', enlarge: 'Ampliar',
  },
  en: {
    title: 'Press and radio',
    intro: 'I have been interviewed on Cadena SER, the Spanish radio network, featured in newspapers and magazines, and written race reports for the magazine Planeta Running.',
    listen: 'Listen', read: 'Read', race: 'See the race', enlarge: 'Enlarge',
  },
};

function Press() {
  const { language } = useLanguage();
  const text = TEXT[language];
  const { data } = useLiveData('prensa.json');
  const [opened, setOpened] = useState(null);

  const items = [...(data ?? [])].sort((a, b) => (b.fecha ?? '').localeCompare(a.fecha ?? ''));
  const pick = (item, field) => (language === 'en' && item[`${field}En`]) || item[field];
  const when = (date) => {
    if (date.length === 4) return date;
    return date.length === 7 ? formatDate(`${date}-01`, language, { month: 'long', year: 'numeric' }) : formatDate(date, language);
  };

  const card = (item) => {
    const race = RACES.find((one) => one.id === item.carrera);
    const photos = (item.fotos ?? []).map((file) => ({ url: liveUrl(`prensa/${file}`), caption: `${item.medio}: ${pick(item, 'titulo')}` }));
    return (
      <li key={`${item.medio}${item.titulo}`} className="flex flex-col rounded-lg bg-surface overflow-hidden">
        {photos.length > 0 && (
          <button type="button" onClick={() => setOpened(photos)} aria-label={`${text.enlarge}: ${pick(item, 'titulo')}`} className="block w-full cursor-zoom-in">
            <img src={photos[0].url} alt="" loading="lazy" className="w-full h-64 object-cover object-top bg-deep" />
          </button>
        )}
        <div className="p-5">
          <p className="text-sm text-accent-soft">{[item.medio, item.fecha && when(item.fecha)].filter(Boolean).join(' · ')}</p>
          <h3 className="mt-1 text-xl font-bold">{pick(item, 'titulo')}</h3>
          {item.nota && <p className="mt-2">{pick(item, 'nota')}</p>}
          {item.audio && <audio controls preload="none" src={liveUrl(`prensa/${item.audio}`)} className="w-full mt-4" />}
          <p className="flex flex-wrap gap-x-6 gap-y-2 mt-3 empty:hidden">
            {item.enlace && (
              <a href={item.enlace} target="_blank" rel="noopener noreferrer" className="text-accent-soft underline underline-offset-4 hover:text-ink">
                {item.tipo === 'radio' ? text.listen : text.read}
              </a>
            )}
            {race && (
              <Link to={`/race/${race.id}`} className="text-accent-soft underline underline-offset-4 hover:text-ink">
                {text.race}<span className="sr-only">: {localRace(race, language).title}</span>
              </Link>
            )}
          </p>
        </div>
      </li>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-3">{text.title}</h1>
      <p className="text-lg max-w-3xl">{text.intro}</p>
      {SECTIONS.map((section) => {
        const list = items.filter((item) => item.tipo === section.type);
        return list.length > 0 && (
          <section key={section.type} className="mt-12">
            <h2 className="text-2xl font-bold mb-4">{section[language]}</h2>
            <ul className="focus-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">{list.map(card)}</ul>
          </section>
        );
      })}
      {opened && <Lightbox photos={opened} start={0} onClose={() => setOpened(null)} />}
    </div>
  );
}

export default Press;
