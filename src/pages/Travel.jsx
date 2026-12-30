import { useEffect, useMemo, useState } from 'react';
import { Link, SharedBox } from '../components/Transitions';
import RaceTypeIcon from '../components/RaceTypeIcon';
import WorldMap from '../components/WorldMap';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { useLiveData } from '../utils/liveData';
import { RACES, formatDate, localRace } from '../utils/races';
import { TRIPS_FILE, readTrips } from '../utils/travel';
import { FAMILY_VISITED, MAP_COLORS, RACED, VISITED, countryName, mapType } from '../utils/worldMap';

const TEXT = {
  es: {
    section: 'Otros hobbies', title: 'Viajes',
    intro: (n) => `Entre mi mujer y yo hemos visitado ${n} países. Muchos los conocí corriendo; a otros fuimos solo a verlos.`,
    help: 'Pulsa un país en el mapa o en la lista.', all: 'Todos', trips: 'Los viajes', soon: 'Muy pronto contaré aquí cada viaje: dónde estuvimos y lo que vimos.',
    racesIn: 'Carreras que he hecho aquí', nothing: 'Todavía no he contado nada de este país.',
    loading: 'Cargando el mapa…', error: 'No se ha podido cargar el mapa. Recarga la página.',
    map: { mapLabel: 'Mapa del mundo con los países visitados en naranja', zoomIn: 'Acercar', zoomOut: 'Alejar' },
  },
  en: {
    section: 'Other hobbies', title: 'Travel',
    intro: (n) => `Between us, my wife and I have visited ${n} countries. I got to know many of them running; others we went to just to see.`,
    help: 'Select a country on the map or in the list.', all: 'All', trips: 'The trips', soon: 'I will soon write about each trip here: where we went and what we saw.',
    racesIn: 'Races I have run here', nothing: 'I have not written about this country yet.',
    loading: 'Loading the map…', error: 'The map could not be loaded. Please reload the page.',
    map: { mapLabel: 'World map with the visited countries in orange', zoomIn: 'Zoom in', zoomOut: 'Zoom out' },
  },
};

const NO_PLACES = [];
const chip = (active) =>
  `px-3 py-1.5 rounded-full border text-sm transition-colors ${active ? 'border-accent bg-accent-tint text-ink' : 'border-line text-soft hover:border-accent'}`;

function Travel() {
  const { language } = useLanguage();
  const text = TEXT[language];
  const { data, loading } = useLiveData(TRIPS_FILE);
  const [shapes, setShapes] = useState(null);
  const [failed, setFailed] = useState(false);
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/mapa-mundi.json`)
      .then((response) => { if (!response.ok) throw new Error(response.status); return response.json(); })
      .then((map) => setShapes(map.countries))
      .catch(() => setFailed(true));
  }, []);

  const visited = useMemo(() => new Set([...RACED, ...VISITED, ...FAMILY_VISITED, ...(data ?? []).flatMap((trip) => trip.paises ?? [])]), [data]);
  const names = [...visited].map((code) => [code, countryName(code, language)]).sort((a, b) => a[1].localeCompare(b[1], language));
  const trips = readTrips(data, language);
  const shown = trips.filter((trip) => !country || trip.codes.includes(country));
  const races = country ? RACES.filter((race) => race.code === country).sort((a, b) => b.date.localeCompare(a.date)).map((race) => localRace(race, language)) : [];

  return (
    <div className="container mx-auto px-4 py-12">
      <p className="text-accent-soft mb-2">{text.section}</p>
      <h1 className="text-4xl md:text-5xl font-bold mb-4">{text.title}</h1>
      <p className="text-lg max-w-2xl">{text.intro(visited.size)}</p>
      <p className="text-muted mt-1 mb-6">{text.help}</p>

      {shapes ? (
        <WorldMap countries={shapes} places={NO_PLACES} language={language} text={text.map} onCountry={setCountry} visited={visited} selected={country ?? undefined} />
      ) : (
        <div className="flex items-center justify-center rounded-lg border border-line bg-surface text-muted" style={{ aspectRatio: '1000 / 451' }}>
          {failed ? text.error : text.loading}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mt-5">
        <button type="button" className={chip(!country)} aria-pressed={!country} onClick={() => setCountry(null)}>{text.all}</button>
        {names.map(([code, name]) => (
          <button key={code} type="button" className={chip(country === code)} aria-pressed={country === code} onClick={() => setCountry(code)}>
            <span className="inline-block w-2 h-2 mr-2 rounded-full align-middle" style={{ backgroundColor: country === code ? MAP_COLORS.raced.fill : MAP_COLORS.visited.fill }} aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>

      <section className="mt-12" aria-live="polite">
        <h2 className="text-2xl font-bold mb-4">{country ? countryName(country, language) : text.trips}</h2>
        {!shown.length && !loading && (!country || !races.length) && <p className="text-lg">{country ? text.nothing : text.soon}</p>}
        {shown.length > 0 && (
          <ul className="focus-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {shown.map((trip) => (
              <li key={trip.id}>
                <Link to={`/travel/${trip.id}`} className="group block h-full rounded-lg overflow-hidden bg-surface">
                  {trip.photos[0] && (
                    <SharedBox to={`/travel/${trip.id}`} className="overflow-hidden">
                      <img src={trip.photos[0].url} alt="" loading="lazy" className="w-full aspect-[4/3] object-cover bg-deep" />
                    </SharedBox>
                  )}
                  <div className="p-5">
                    <p className="text-sm text-accent-soft">{[trip.countries, trip.date].filter(Boolean).join(' · ')}</p>
                    <h3 className="mt-1 text-xl font-bold group-hover:text-accent-soft">{trip.title}</h3>
                    {trip.summary && <p className="mt-2">{trip.summary}</p>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {races.length > 0 && (
          <>
            <h3 className={`text-lg font-bold mb-3 ${shown.length ? 'mt-8' : ''}`}>{text.racesIn}</h3>
            <ul className="focus-list grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {races.map((race) => (
                <li key={race.id}>
                  <Link to={`/race/${race.id}`} className="flex items-center gap-3 h-full rounded-lg bg-surface p-3 hover:bg-raised transition-colors">
                    <RaceTypeIcon type={mapType(race)} size={34} />
                    <span className="min-w-0">
                      <span className="block font-semibold text-ink">{race.title}</span>
                      <span className="block text-sm text-muted">{race.place} · {formatDate(race.date, language, { month: 'long', year: 'numeric' })}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}

export default Travel;
