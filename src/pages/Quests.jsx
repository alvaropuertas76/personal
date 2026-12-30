import { Link } from '../components/Transitions';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { formatDate, toSeconds } from '../utils/races';
import { DESERTS, MAJORS } from '../utils/quests';

/** Los seis Majors y los cuatro desiertos: lo hecho y lo que falta. */
function Quests() {
  const { language } = useLanguage();
  const es = language === 'es';
  const year = (race) => race.date.slice(0, 4);
  const when = (race) => formatDate(race.start, language, { month: 'long', year: 'numeric' });

  const card = (item) => {
    const { done, attempts, next } = item;
    const best = done.length ? done.reduce((a, b) => (toSeconds(b.time) < toSeconds(a.time) ? b : a)) : null;
    const photo = [best, ...done, ...attempts].find((race) => race?.image);
    return (
      <li key={item.key} className={`relative flex flex-col justify-end rounded-lg overflow-hidden p-5 ${photo ? 'min-h-72' : 'min-h-32 sm:min-h-72'} ${best ? '' : 'border-2 border-dashed border-line bg-surface'}`}>
        {photo && (
          <>
            <img src={photo.image} alt="" loading="lazy" className={`absolute inset-0 w-full h-full object-cover ${best ? '' : 'opacity-40 grayscale'}`} style={{ objectPosition: `50% ${photo.imagePosition ?? 50}%` }} />
            <span className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/10" />
          </>
        )}
        <div className="relative text-white">
          <h3 className="text-2xl font-bold">
            {best && <i className="fas fa-check text-accent-soft mr-2" aria-hidden="true" />}
            {item[language]}
          </h3>
          {best ? (
            <ul className="mt-2 space-y-1">
              {done.map((race) => (
                <li key={race.id}>
                  <Link to={`/race/${race.id}`} className="underline underline-offset-4 hover:text-accent-soft">
                    {year(race)} · {race.time}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2">
              {next && (es ? `Pendiente: ${when(next)}` : `To come: ${when(next)}`)}
              {!next && (es ? 'Pendiente' : 'To come')}
            </p>
          )}
          {attempts.map((race) => (
            <p key={race.id} className="mt-1">
              <Link to={`/race/${race.id}`} className="underline underline-offset-4 hover:text-accent-soft">
                {es ? `Primer intento en ${year(race)}, sin terminar` : `First attempt in ${year(race)}, not finished`}
              </Link>
            </p>
          ))}
        </div>
      </li>
    );
  };

  const section = (title, intro, items, columns) => {
    const count = items.filter((item) => item.done.length).length;
    return (
      <section>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
            <p className="text-muted mt-1 max-w-2xl">{intro}</p>
          </div>
          <p className="text-ink"><strong className="text-5xl font-extrabold">{count}</strong> {es ? 'de' : 'of'} {items.length}</p>
        </div>
        <div className="flex gap-1.5 mt-5 mb-6" aria-hidden="true">
          {items.map((item) => <span key={item.key} className={`h-2 flex-1 rounded-full ${item.done.length ? 'bg-accent' : 'bg-raised'}`} />)}
        </div>
        <ul className={`focus-list grid grid-cols-1 sm:grid-cols-2 gap-4 ${columns}`}>{items.map(card)}</ul>
      </section>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <h1 className="text-3xl md:text-4xl font-bold">{es ? 'Los seis Majors y los cuatro desiertos' : 'The six Majors and the four deserts'}</h1>
      {section(
        es ? 'Los seis Majors' : 'The six Majors',
        es
          ? 'Los seis maratones que dan la medalla Six Star: Nueva York, Berlín, Chicago, Boston, Londres y Tokio.'
          : 'The six marathons behind the Six Star medal: New York, Berlin, Chicago, Boston, London and Tokyo.',
        MAJORS,
        'lg:grid-cols-3'
      )}
      {section(
        es ? 'Los cuatro desiertos' : 'The four deserts',
        es
          ? 'Cuatro carreras de 250 km por etapas, cargando con todo: Atacama, Gobi, Namib y la Antártida.'
          : 'Four 250 km stage races, carrying everything: Atacama, Gobi, Namib and Antarctica.',
        DESERTS,
        'lg:grid-cols-4'
      )}
      <Link to="/next-challenges" className="inline-block text-accent-soft underline underline-offset-4 hover:text-ink">
        {es ? 'Ver el calendario de carreras' : 'See the race schedule'}
      </Link>
    </div>
  );
}

export default Quests;
