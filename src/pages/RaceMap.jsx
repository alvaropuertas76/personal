import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from '../components/Transitions';
import WorldMap from '../components/WorldMap';
import RaceTypeIcon from '../components/RaceTypeIcon';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { RACES, formatDate, isFinished, localRace } from '../utils/races';
import { MAP_COLORS, MAP_TYPES, PLACES, RACE_COUNTRIES, RACED, VISITED, countryName, mapType } from '../utils/worldMap';

const TEXT = {
  es: {
    title: 'Mis carreras por el mundo',
    intro: 'Pulsa un icono para acercarte y ver qué carreras hice allí, o elige un país.',
    types: { marathon: 'Maratones', ultra: 'Ultramaratones', triathlon: 'Triatlones' },
    typeNames: { marathon: ['maratón', 'maratones'], ultra: ['ultramaratón', 'ultramaratones'], triathlon: ['triatlón', 'triatlones'] },
    countries: 'países visitados', withRaces: 'con carreras', cities: 'lugares', races: 'carreras',
    legend: { raced: 'He competido', visited: 'Visitado', pending: 'Por visitar' }, also: 'También he visitado, sin competir:',
    world: 'Todo el mundo', dnf: 'No terminada', loading: 'Cargando el mapa…', error: 'No se ha podido cargar el mapa. Recarga la página.',
    none: 'No hay carreras de ese tipo aquí.', list: 'Todas las carreras',
    map: { mapLabel: 'Mapa del mundo con los países donde he competido en rojo y los visitados en naranja', zoomIn: 'Acercar', zoomOut: 'Alejar', places: (n) => `${n} lugares` },
    tip: 'Para acercarte también puedes usar Ctrl (o ⌘) y la rueda del ratón, o dos dedos en el móvil.',
  },
  en: {
    title: 'My races around the world',
    intro: 'Select an icon to zoom in and see the races I ran there, or choose a country.',
    types: { marathon: 'Marathons', ultra: 'Ultramarathons', triathlon: 'Triathlons' },
    typeNames: { marathon: ['marathon', 'marathons'], ultra: ['ultramarathon', 'ultramarathons'], triathlon: ['triathlon', 'triathlons'] },
    countries: 'countries visited', withRaces: 'with races', cities: 'places', races: 'races',
    legend: { raced: 'Raced', visited: 'Visited', pending: 'Yet to visit' }, also: 'I have also visited, without racing:',
    world: 'Whole world', dnf: 'Did not finish', loading: 'Loading the map…', error: 'The map could not be loaded. Please reload the page.',
    none: 'No races of that type here.', list: 'All races',
    map: { mapLabel: 'World map with the countries I have raced in in red and the ones I have visited in orange', zoomIn: 'Zoom in', zoomOut: 'Zoom out', places: (n) => `${n} places` },
    tip: 'You can also zoom with Ctrl (or ⌘) and the mouse wheel, or with two fingers on a phone.',
  },
};

const chip = (active) =>
  `inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm transition-colors ${active ? 'border-accent bg-accent-tint text-ink' : 'border-line text-muted hover:text-ink'}`;

function RaceMap() {
  const { language: selected } = useLanguage();
  const language = selected === 'es' ? 'es' : 'en';
  const text = TEXT[language];
  const [countries, setCountries] = useState(null);
  const [failed, setFailed] = useState(false);
  const [hidden, setHidden] = useState([]);
  const [choice, setChoice] = useState(null); // { code } o { ids }
  const [focus, setFocus] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/mapa-mundi.json`)
      .then((response) => { if (!response.ok) throw new Error(response.status); return response.json(); })
      .then((data) => setCountries(data.countries))
      .catch(() => setFailed(true));
  }, []);

  const places = useMemo(
    () => PLACES.map((place) => ({ ...place, races: place.races.filter((race) => !hidden.includes(mapType(race))) })).filter((place) => place.races.length),
    [hidden],
  );

  const pickCountry = useCallback((code) => {
    setChoice({ code });
    const list = PLACES.filter((place) => place.races[0].code === code);
    if (list.length) setFocus({ places: list });
  }, []);
  const pickWorld = () => { setChoice(null); setFocus({ places: [] }); };
  const pickGroup = (group) => setChoice({ ids: new Set(group.places.map((place) => place.key)) });
  const toggle = (type) => setHidden((now) => (now.includes(type) ? now.filter((item) => item !== type) : [...now, type]));

  const list = places
    .filter((place) => !choice || (choice.code ? place.races[0].code === choice.code : choice.ids.has(place.key)))
    .flatMap((place) => place.races)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((race) => localRace(race, language));

  const placeNames = [...new Set(list.map((race) => race.place))];
  const countryCodes = [...new Set(list.map((race) => race.code))];
  let heading = text.list;
  if (choice?.code) heading = countryName(choice.code, language);
  else if (choice && placeNames.length === 1) [heading] = placeNames;
  else if (choice && countryCodes.length) heading = countryCodes.map((code) => countryName(code, language)).join(', ');

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center">{text.title}</h1>
      <p className="text-center text-accent-soft mt-3">
        {RACED.size + VISITED.size} {text.countries} · {RACED.size} {text.withRaces} · {PLACES.length} {text.cities} · {RACES.length} {text.races}
      </p>
      <p className="text-center text-muted mt-2 mb-6">{text.intro}</p>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex flex-wrap gap-2">
          {MAP_TYPES.map((type) => (
            <button key={type} type="button" className={chip(!hidden.includes(type))} aria-pressed={!hidden.includes(type)} onClick={() => toggle(type)}>
              <RaceTypeIcon type={type} />
              {text.types[type]} ({RACES.filter((race) => mapType(race) === type).length})
            </button>
          ))}
        </div>
        <div className="flex gap-4 text-sm text-muted">
          {Object.entries(MAP_COLORS).map(([name, { fill, stroke }]) => (
            <span key={name} className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-sm border" style={{ backgroundColor: fill, borderColor: stroke }} />{text.legend[name]}
            </span>
          ))}
        </div>
      </div>

      {countries ? (
        <WorldMap countries={countries} places={places} focus={focus} language={language} text={text.map} typeNames={text.typeNames} onGroup={pickGroup} onCountry={pickCountry} />
      ) : (
        <div className="flex items-center justify-center rounded-lg border border-line bg-surface text-muted" style={{ aspectRatio: '1000 / 451' }}>
          {failed ? text.error : text.loading}
        </div>
      )}
      <p className="text-xs text-muted mt-2">{text.tip}</p>

      <div className="flex flex-wrap gap-2 mt-6">
        <button type="button" className={chip(!choice)} onClick={pickWorld}>{text.world}</button>
        {RACE_COUNTRIES.map(({ code, total }) => (
          <button key={code} type="button" className={chip(choice?.code === code)} onClick={() => pickCountry(code)}>
            {countryName(code, language)} <span className="text-accent-soft">{total}</span>
          </button>
        ))}
      </div>

      {VISITED.size > 0 && (
        <p className="text-sm text-muted mt-4">
          {text.also} {[...VISITED].map((code) => countryName(code, language)).sort((a, b) => a.localeCompare(b, language)).join(', ')}.
        </p>
      )}

      <section className="mt-10" aria-live="polite">
        <h2 className="text-2xl font-bold mb-4">{heading} <span className="text-muted text-lg font-normal">({list.length})</span></h2>
        {list.length === 0 && <p className="text-muted">{text.none}</p>}
        <ul className="focus-list grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((race) => (
            <li key={race.id}>
              <Link to={`/race/${race.id}`} className="flex items-center gap-3 h-full rounded-lg border border-line bg-surface p-3 hover:border-accent transition-colors">
                <RaceTypeIcon type={mapType(race)} size={34} />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{race.title}</span>
                  <span className="block text-sm text-muted">{race.place} · {formatDate(race.date, language, { month: 'short', year: 'numeric' })}</span>
                </span>
                <span className={`text-sm text-right ${isFinished(race) ? 'text-soft' : 'text-muted'}`}>{isFinished(race) ? race.time : text.dnf}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default RaceMap;
