import { useLanguage } from '../translations/LanguageContext.jsx';
import { SITE_URL, googleUrl, raceSlug } from '../utils/calendarFile';

/** Añade una carrera al calendario o, sin `race`, suscribe a todas. `light`: sobre fondo de color. */
function AddToCalendar({ race, light = false }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const all = `${SITE_URL.replace('https:', 'webcal:')}/calendario/carreras-${language}.ics`;
  const google = race ? googleUrl(race, language) : `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(all)}`;
  const file = race ? `${import.meta.env.BASE_URL}calendario/${raceSlug(race)}-${language}.ics` : all;
  const link = 'block py-1.5 underline underline-offset-4';

  return (
    <details className={light ? 'text-white' : 'text-accent-soft'}>
      <summary className="cursor-pointer font-medium w-fit">
        {race ? (es ? 'Añadir al calendario' : 'Add to calendar') : es ? 'Poner todas mis carreras en tu calendario' : 'Put all my races in your calendar'}
      </summary>
      <div className="mt-2 pl-4">
        <a href={google} target="_blank" rel="noopener noreferrer" className={link}>Google Calendar</a>
        <a href={file} className={link}>{race ? (es ? 'iPhone, Mac u Outlook' : 'iPhone, Mac or Outlook') : es ? 'iPhone o Mac' : 'iPhone or Mac'}</a>
        {!race && (
          <p className={light ? '' : 'text-muted'}>
            {es ? 'Es una suscripción: si añado o cambio una carrera, se actualiza en tu calendario.' : 'This is a subscription: if I add or change a race, your calendar updates.'}
          </p>
        )}
      </div>
    </details>
  );
}

export default AddToCalendar;
