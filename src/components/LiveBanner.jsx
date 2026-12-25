import { Link } from 'react-router-dom';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { currentTime, liveRaces } from '../utils/live';
import { localEvent } from '../utils/races';

/** Aviso en la portada desde tres días antes de una carrera con seguimiento. */
function LiveBanner() {
  const { language } = useLanguage();
  const es = language === 'es';
  const found = liveRaces(currentTime()).find((race) => race.soon);
  if (!found) return null;
  const { title } = localEvent(found, language);

  return (
    <Link to={`/live${window.location.search}`} className="block bg-accent-strong hover:bg-accent text-white transition-colors">
      <span className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center">
        <strong className="text-lg">
          {found.phase === 'live' ? (es ? `Estoy corriendo: ${title}` : `I am racing now: ${title}`) : es ? `En nada empieza: ${title}` : `Starting very soon: ${title}`}
        </strong>
        <span className="underline underline-offset-4">{es ? 'Sígueme en directo' : 'Follow me live'}</span>
      </span>
    </Link>
  );
}

export default LiveBanner;
