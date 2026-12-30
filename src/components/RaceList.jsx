import { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { Link, SharedBox } from './Transitions';
import RaceCover from './RaceCover';
import { crossfade } from '../utils/crossfade';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { RACES, TYPE_LABELS, formatDate, formatNumber, isFinished, localRace, toSeconds } from '../utils/races';

const TEXT = {
  es: {
    search: 'Buscar', placeholder: 'Nombre, lugar o país', year: 'Año', allYears: 'Todos', type: 'Tipo', allTypes: 'Todos',
    sort: 'Ordenar por', newest: 'Más recientes', oldest: 'Más antiguas', fastest: 'Mejor tiempo', longest: 'Mayor distancia',
    finished: 'terminadas', dnf: 'No terminada', details: 'Ver ficha', none: 'No hay carreras con esos filtros.', reset: 'Quitar filtros',
  },
  en: {
    search: 'Search', placeholder: 'Name, place or country', year: 'Year', allYears: 'All', type: 'Type', allTypes: 'All',
    sort: 'Sort by', newest: 'Newest', oldest: 'Oldest', fastest: 'Best time', longest: 'Longest',
    finished: 'finished', dnf: 'Did not finish', details: 'View race', none: 'No races match those filters.', reset: 'Clear filters',
  },
};

const SORTS = {
  newest: (a, b) => b.date.localeCompare(a.date),
  oldest: (a, b) => a.date.localeCompare(b.date),
  fastest: (a, b) => (toSeconds(a.time) ?? Infinity) - (toSeconds(b.time) ?? Infinity),
  longest: (a, b) => (b.distance ?? 0) - (a.distance ?? 0),
};

const field = 'w-full border border-line rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent';

function RaceList({ category, title, intro }) {
  const { language } = useLanguage();
  const text = TEXT[language] ?? TEXT.en;
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('');
  const [type, setType] = useState('');
  const [sort, setSort] = useState('newest');

  const all = useMemo(
    () => RACES.filter((race) => race.category === category).map((race) => localRace(race, language)),
    [category, language],
  );
  const years = [...new Set(all.map((race) => race.date.slice(0, 4)))].sort().reverse();
  const types = [...new Set(all.map((race) => race.type).filter(Boolean))].sort();
  const typeLabel = (value) => (language === 'es' ? value : TYPE_LABELS[value] ?? value);

  const shown = all
    .filter(
      (race) =>
        (!year || race.date.startsWith(year)) &&
        (!type || race.type === type) &&
        `${race.title} ${race.place} ${race.country}`.toLowerCase().includes(query.trim().toLowerCase())
    )
    .sort(SORTS[sort]);

  const reset = () => {
    setQuery('');
    setYear('');
    setType('');
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-2">{title}</h1>
      <p className="text-muted mb-8">{intro}</p>

      <div className="bg-surface rounded-lg p-4 mb-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <label className="col-span-2 lg:col-span-1 text-sm text-soft">
          {text.search}
          <input id="race-search" type="search" className={`${field} mt-1 text-base`} placeholder={text.placeholder} value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label className="text-sm text-soft">
          {text.year}
          <select id="race-year" className={`${field} mt-1 text-base`} value={year} onChange={(e) => { const { value } = e.target; crossfade(() => setYear(value)); }}>
            <option value="">{text.allYears}</option>
            {years.map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
        {types.length > 1 && (
          <label className="text-sm text-soft">
            {text.type}
            <select id="race-type" className={`${field} mt-1 text-base`} value={type} onChange={(e) => { const { value } = e.target; crossfade(() => setType(value)); }}>
              <option value="">{text.allTypes}</option>
              {types.map((value) => <option key={value} value={value}>{typeLabel(value)}</option>)}
            </select>
          </label>
        )}
        <label className="text-sm text-soft">
          {text.sort}
          <select id="race-sort" className={`${field} mt-1 text-base`} value={sort} onChange={(e) => { const { value } = e.target; crossfade(() => setSort(value)); }}>
            {Object.keys(SORTS).map((key) => <option key={key} value={key}>{text[key]}</option>)}
          </select>
        </label>
      </div>

      <p className="text-muted mb-6" aria-live="polite">
        {shown.filter(isFinished).length} {text.finished}
        {shown.some((race) => !isFinished(race)) && ` · ${shown.filter((race) => !isFinished(race)).length} DNF`}
      </p>

      <div className="focus-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((race) => {
          const distance = race.distance ? `${formatNumber(race.distance, language, 1)} km` : typeLabel(race.type);
          return (
            <Link key={race.id} to={`/race/${race.id}`} className="bg-surface rounded-lg overflow-hidden race-card flex flex-col">
              <SharedBox to={`/race/${race.id}`} className="h-52 overflow-hidden">
                <RaceCover race={race} distance={distance} />
              </SharedBox>
              <div className="p-5 flex flex-col flex-grow">
                <h2 className="text-xl font-bold">
                  {race.title}
                </h2>
                <p className="text-muted text-sm mt-1">{race.place}, {formatDate(race.date, language)}</p>
                {race.note && <p className="text-soft text-sm mt-3">{race.note}</p>}
                <div className="flex justify-between items-end mt-auto pt-4">
                  <span className={isFinished(race) ? 'text-2xl font-bold text-ink' : 'text-muted'}>
                    {isFinished(race) ? race.time ?? '' : text.dnf}
                  </span>
                  <span className="text-accent-soft text-sm">{race.type ? typeLabel(race.type) : text.details}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {shown.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted text-lg mb-4">{text.none}</p>
          <button className="px-4 py-2 bg-accent-strong text-white rounded-md hover:bg-accent transition-colors" onClick={() => crossfade(reset)}>
            {text.reset}
          </button>
        </div>
      )}
    </div>
  );
}

RaceList.propTypes = {
  category: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  intro: PropTypes.string.isRequired,
};

export default RaceList;
