import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link, SHARED } from '../components/Transitions';
import Lightbox from '../components/Lightbox';
import MapSection from '../components/MapSection';
import RaceCover from '../components/RaceCover';
import RaceRoute from '../components/RaceRoute';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { gearOf, gearText, useGear } from '../utils/gear';
import { RACES, TYPE_LABELS, formatDate, formatNumber, isFinished, localRace, pace } from '../utils/races';

const CATEGORIES = {
  marathon: { path: '/marathons', es: 'Maratones', en: 'Marathons' },
  ultra: { path: '/ultramarathons', es: 'Ultramaratones', en: 'Ultramarathons' },
  staged: { path: '/staged-ultramarathons', es: 'Ultramaratones por etapas', en: 'Staged ultramarathons' },
  triathlon: { path: '/triathlons', es: 'Triatlones', en: 'Triathlons' },
};

const SEGMENTS = { Natación: 'Swim', Ciclismo: 'Bike', Carrera: 'Run' };

function RaceDetail() {
  const { id } = useParams();
  const { language } = useLanguage();
  const es = language === 'es';
  const gearData = useGear();
  const [opened, setOpened] = useState(null);
  const found = RACES.find((item) => item.id === id);
  const race = found && localRace(found, language);

  if (!race) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center">
        <h1 className="text-3xl font-bold">{es ? 'No encuentro esa carrera' : 'Race not found'}</h1>
        <Link to="/marathons" className="px-6 py-3 bg-accent-strong hover:bg-accent text-white rounded-lg">
          {es ? 'Ver los maratones' : 'See the marathons'}
        </Link>
      </div>
    );
  }

  const category = CATEGORIES[race.category];
  const siblings = RACES.filter((item) => item.category === race.category);
  const position = siblings.indexOf(found);
  const [newer, older] = [siblings[position - 1], siblings[position + 1]].map((item) => item && localRace(item, language));
  const gear = gearOf(race, gearData);
  const finished = isFinished(race);
  const cover = race.image && {
    url: race.image,
    caption: `${race.title}, ${race.date.slice(0, 4)}`,
    credit: race.imageCredit && [race.imageCredit.author, race.imageCredit.license].filter(Boolean).join(', '),
  };
  const photos = race.photos ?? [];
  const gallery = cover && !photos.some((photo) => photo.url === cover.url) ? [cover, ...photos] : photos;
  const openPhoto = (url) => setOpened(gallery.findIndex((photo) => photo.url === url));
  const km = race.distance && `${formatNumber(race.distance, language, 3)} km`;

  const figures = [
    [es ? 'Tiempo' : 'Time', finished ? race.time : es ? 'No terminada' : 'Did not finish'],
    [es ? 'Distancia' : 'Distance', km],
    [es ? 'Ritmo medio' : 'Average pace', pace(race)],
    [es ? 'Desnivel positivo' : 'Elevation gain', race.elevation && `${formatNumber(race.elevation, language)} m`],
  ].filter(([, value]) => value);

  return (
    <article>
      <div style={SHARED} className="relative h-72 md:h-96 overflow-hidden">
        <RaceCover race={race} hero className={race.image ? '' : '[&>*]:hidden'} />
        <div className="absolute inset-0 bg-gradient-to-t from-page via-page/60 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 container mx-auto px-4 pb-8">
          <p className="text-accent-soft font-medium mb-2">
            {category[es ? 'es' : 'en']}
            {race.type && ` · ${es ? race.type : TYPE_LABELS[race.type] ?? race.type}`}
            {race.number && ` · ${es ? 'n.º' : 'no.'} ${race.number}`}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold">{race.title}</h1>
          <p className="text-soft mt-3 text-lg">
            {race.place}{race.place !== race.country && `, ${race.country}`} · {formatDate(race.date, language)}
          </p>
        </div>
        {cover && (
          <button
            type="button"
            onClick={() => openPhoto(cover.url)}
            aria-label={es ? 'Ampliar la foto' : 'Enlarge the photo'}
            className="absolute inset-0 w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
          />
        )}
      </div>

      {race.imageCredit && (
        <p className="container mx-auto px-4 pt-3 text-xs text-muted">
          {race.imageCredit.url ? (
            <>
              {es ? 'Imagen del lugar' : 'Picture of the place'}:{' '}
              <a href={race.imageCredit.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">
                {race.imageCredit.author}, {race.imageCredit.license}, Wikimedia Commons
              </a>{' '}
              ({es ? 'recortada' : 'cropped'})
            </>
          ) : (
            `${es ? 'Foto' : 'Photo'}: ${race.imageCredit.author}`
          )}
        </p>
      )}

      <div className="container mx-auto px-4 py-8 space-y-10">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {figures.map(([label, value]) => (
            <div key={label} className="bg-surface rounded-lg p-5 flex flex-col">
              <dt className="text-muted text-sm">{label}</dt>
              <dd className="text-2xl md:text-3xl font-bold text-ink mt-1">{value}</dd>
            </div>
          ))}
        </dl>

        {race.note && <p className="text-lg text-ink bg-accent-tint rounded-lg p-5">{race.note}</p>}

        {race.segments && (
          <section>
            <h2 className="text-2xl font-bold mb-4">{es ? 'Parciales' : 'Splits'}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {race.segments.map((segment) => (
                <div key={segment.name} className="bg-surface rounded-lg p-5">
                  <div className="text-muted text-sm">{es ? segment.name : SEGMENTS[segment.name]}</div>
                  <div className="text-2xl font-bold text-ink mt-1">{segment.time}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {race.stages?.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-1">{es ? 'Etapas grabadas con Garmin' : 'Stages recorded with Garmin'}</h2>
            <p className="text-muted text-sm mb-4">
              {es ? 'Puede faltar alguna, así que no siempre suman el total oficial.' : 'Some may be missing, so they do not always add up to the official total.'}
            </p>
            <div className="bg-surface rounded-lg overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-muted text-sm">
                  <tr>
                    {[es ? 'Fecha' : 'Date', 'km', es ? 'Tiempo' : 'Time', es ? 'Desnivel' : 'Climb'].map((head) => (
                      <th key={head} className="px-4 py-3 font-medium">{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="focus-list">
                  {race.stages.map((stage) => (
                    <tr key={stage.date} className="border-t border-line whitespace-nowrap">
                      <td className="px-4 py-3">{formatDate(stage.date, language, { day: 'numeric', month: 'short' })}</td>
                      <td className="px-4 py-3">{formatNumber(stage.distance, language, 1)}</td>
                      <td className="px-4 py-3 font-semibold text-ink">{stage.time}</td>
                      <td className="px-4 py-3">{formatNumber(stage.elevation, language)} m</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {gear.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-4">{es ? 'Material' : 'Gear'}</h2>
            <ul className="focus-list grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gear.map((item) => (
                <li key={item.id}>
                  <Link to="/gear" className="block h-full bg-surface rounded-lg p-5 border border-line hover:border-accent transition-colors">
                    <span className="block text-sm text-accent-soft">{item.marca}</span>
                    <span className="block text-lg font-bold text-ink">{gearText(item, language).nombre}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {race.photos && (
          <section>
            <h2 className="text-2xl font-bold mb-4">{es ? 'Fotos' : 'Photos'}</h2>
            <div className="focus-list grid grid-cols-1 sm:grid-cols-2 gap-4">
              {race.photos.map((photo) => (
                <figure key={photo.url} className="bg-surface rounded-lg overflow-hidden">
                  <button type="button" onClick={() => openPhoto(photo.url)} aria-label={`${es ? 'Ampliar' : 'Enlarge'}: ${photo.caption}`} className="block w-full cursor-zoom-in">
                    <img src={photo.url} alt="" className={`w-full h-96 ${photo.portrait ? 'object-contain bg-deep' : 'object-cover'}`} loading="lazy" />
                  </button>
                  <figcaption className="p-3 text-sm text-muted">
                    {photo.caption}
                    {photo.credit && ` · ${es ? 'Foto' : 'Photo'}: ${photo.credit}`}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {race.track ? (
          <RaceRoute key={race.id} race={race} />
        ) : (
          <section>
            <h2 className="text-2xl font-bold mb-4">{es ? 'Dónde fue' : 'Where it was'}</h2>
            <MapSection key={race.id} coordinates={race.coordinates} title={race.title} />
          </section>
        )}

        <nav className="flex flex-wrap justify-between gap-4 border-t border-line pt-6">
          {older ? <Link to={`/race/${older.id}`} className="text-accent-soft hover:text-ink">← {older.title} {older.date.slice(0, 4)}</Link> : <span />}
          <Link to={category.path} className="text-soft hover:text-ink">{category[es ? 'es' : 'en']}</Link>
          {newer ? <Link to={`/race/${newer.id}`} className="text-accent-soft hover:text-ink">{newer.title} {newer.date.slice(0, 4)} →</Link> : <span />}
        </nav>
      </div>
      {opened !== null && <Lightbox photos={gallery} start={opened} onClose={() => setOpened(null)} />}
    </article>
  );
}

export default RaceDetail;
