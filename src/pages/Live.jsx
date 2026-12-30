import { useEffect, useState } from 'react';
import { Link } from '../components/Transitions';
import AddToCalendar from '../components/AddToCalendar';
import ExpectedSplits from '../components/ExpectedSplits';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { currentTime, liveRaces } from '../utils/live';
import { useLiveData } from '../utils/liveData';
import { formatDate, localEvent } from '../utils/races';

const secure = (url) => (/^https:\/\//.test(url ?? '') ? url : null);

/**
 * Seguimiento el día de la carrera. El dorsal y los enlaces se leen de directo.json,
 * en la rama "datos", para poder ponerlos a última hora sin publicar la web:
 * { "2027-03-07": { "dorsal": "", "tiempos": "https://...", "mapa": "https://...", "salida": "2027-03-07T09:25:00+09:00" } }
 */
function Live() {
  const { language } = useLanguage();
  const es = language === 'es';
  const [now, setNow] = useState(currentTime);
  const { data } = useLiveData('directo.json');
  const [showPrevious, setShowPrevious] = useState(false);
  const races = liveRaces(now);

  useEffect(() => {
    const timer = setInterval(() => setNow(currentTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  const status = (race) => {
    if (race.phase === 'live') return es ? 'En directo' : 'Live now';
    if (race.phase === 'after') return es ? 'Terminada' : 'Finished';
    const hours = Math.ceil((race.opens - now) / 36e5);
    if (hours <= 48) return hours === 1 ? (es ? 'Falta 1 hora' : '1 hour to go') : es ? `Faltan ${hours} horas` : `${hours} hours to go`;
    const days = Math.ceil(hours / 24);
    return es ? `Faltan ${days} días` : `${days} days to go`;
  };

  const map = (url, title) => (
    <iframe src={url} title={title} loading="lazy" allowFullScreen className="w-full h-[75vh] min-h-[28rem] rounded-lg border border-line bg-raised" />
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{es ? 'Sígueme en directo' : 'Follow me live'}</h1>
      <p className="text-lg text-muted max-w-2xl">
        {es
          ? 'Guarda este enlace: el día de la carrera encontrarás aquí por dónde voy.'
          : 'Save this link: on race day you will find out here how far I have got.'}
      </p>

      {races.length === 0 && (
        <p className="mt-10 bg-surface rounded-lg p-8">
          {es ? 'Ahora mismo no hay ninguna carrera que seguir. ' : 'There is no race to follow right now. '}
          <Link to="/next-challenges" className="text-accent-soft underline underline-offset-4">{es ? 'Ver las próximas' : 'See the upcoming ones'}</Link>
        </p>
      )}

      {races.map((item) => {
        const race = localEvent(item, language);
        const extra = data?.[race.start] ?? {};
        const mapUrl = secure(extra.mapa);
        const timesUrl = secure(extra.tiempos);
        const start = Date.parse(extra.salida) || race.opens;
        const { previousMap, previousYear, previousBib } = race.live;
        return (
          <section key={race.start} className="mt-12">
            <p className={`inline-block px-3 py-1 rounded-full font-semibold ${race.phase === 'live' ? 'bg-accent-strong text-white' : 'bg-raised text-ink'}`}>{status(race)}</p>
            <h2 className="text-2xl md:text-3xl font-bold mt-3">{race.title}</h2>
            <p className="text-muted mt-1">
              {race.end ? `${Number(race.start.slice(8))}–${formatDate(race.end, language)}` : formatDate(race.start, language)} · {race.place}
            </p>
            <p className="mt-4 text-lg">
              {extra.dorsal ? (
                <>{es ? 'Mi dorsal: ' : 'My bib number: '}<strong className="text-3xl text-ink align-middle">{extra.dorsal}</strong></>
              ) : es ? 'Mi dorsal saldrá aquí en cuanto lo tenga.' : 'My bib number will appear here as soon as I have it.'}
            </p>

            {race.phase === 'before' && <div className="mt-4"><AddToCalendar race={item} /></div>}

            {race.live.splits && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6 items-start">
                <ExpectedSplits race={race} start={start} now={now} />
                <div className="bg-surface rounded-lg p-5 md:p-6">
                  <h3 className="text-xl font-bold text-ink">{es ? 'Mis tiempos oficiales' : 'My official times'}</h3>
                  <p className="mt-3">
                    {es
                      ? 'Al pasar por cada punto de control, cada 5 km, la organización publica el tiempo. La página está en japonés, pero arriba puedes elegir otro idioma.'
                      : 'Each time I cross a timing mat, every 5 km, the organisers publish my time. Their page is in Japanese, but you can pick another language at the top.'}
                  </p>
                  {timesUrl ? (
                    <a href={timesUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-5 px-6 py-3 bg-accent-strong hover:bg-accent text-white font-medium rounded-lg">
                      {es ? 'Ver mis tiempos' : 'See my times'}
                    </a>
                  ) : (
                    <p className="mt-4 text-muted">{es ? 'El enlace saldrá aquí cuando lo publiquen, unos días antes.' : 'The link will appear here once it is published, a few days before the race.'}</p>
                  )}
                  {mapUrl && (
                    <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="block mt-5 font-medium text-accent-soft underline underline-offset-4">
                      {es ? 'Ver el mapa de la organización' : 'See the organisers’ map'}
                    </a>
                  )}
                </div>
              </div>
            )}

            {!race.live.splits && (
              <div className="mt-6 space-y-5">
                <p className="max-w-2xl">
                  {es
                    ? 'Llevaré un localizador durante toda la carrera. En el mapa, busca mi dorsal o mi apellido en la lista de corredores («Racers»).'
                    : 'I will carry a tracker for the whole race. On the map, look for my bib number or surname in the “Racers” list.'}
                </p>
                {mapUrl ? (
                  <>
                    {map(mapUrl, es ? `Mapa en directo: ${race.title}` : `Live map: ${race.title}`)}
                    <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="inline-block font-medium text-accent-soft underline underline-offset-4">
                      {es ? 'Abrir el mapa a pantalla completa' : 'Open the map full screen'}
                    </a>
                  </>
                ) : (
                  <p className="text-muted">{es ? 'El mapa saldrá aquí cuando la organización lo abra.' : 'The map will appear here once the organisers open it.'}</p>
                )}
                {!mapUrl && previousMap && (showPrevious ? (
                  <>
                    <p>
                      {es ? `Este es el de ${previousYear}, donde llevaba el dorsal ` : `This is the ${previousYear} one, where I wore number `}
                      <strong className="text-ink">{previousBib}</strong>.
                    </p>
                    {map(previousMap, `${race.title} ${previousYear}`)}
                    <a href={previousMap} target="_blank" rel="noopener noreferrer" className="inline-block font-medium text-accent-soft underline underline-offset-4">
                      {es ? 'Abrirlo a pantalla completa' : 'Open it full screen'}
                    </a>
                  </>
                ) : (
                  <button type="button" onClick={() => setShowPrevious(true)} className="px-6 py-3 border border-accent text-accent-soft hover:bg-accent-tint font-medium rounded-lg">
                    {es ? `Ver cómo era en ${previousYear}` : `See what it looked like in ${previousYear}`}
                  </button>
                ))}
              </div>
            )}
          </section>
        );
      })}

      <p className="mt-14">
        <Link to="/supporter-zone" className="text-accent-soft underline underline-offset-4 hover:text-ink">
          {es ? '¿Me mandas ánimos? Escríbeme aquí' : 'Want to cheer me on? Write to me here'}
        </Link>
      </p>
    </div>
  );
}

export default Live;
