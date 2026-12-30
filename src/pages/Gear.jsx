import { useMemo, useState } from 'react';
import { Link } from '../components/Transitions';
import PropTypes from 'prop-types';
import { crossfade } from '../utils/crossfade';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { formatDate, formatNumber, localRace } from '../utils/races';
import { gearText, inUse, racesWith, reachedLimit, useGear } from '../utils/gear';

const TEXT = {
  es: {
    title: 'Material', intro: 'Las zapatillas y el resto del material que uso para entrenar y competir, con los kilómetros que lleva cada cosa.',
    pairs: 'pares de zapatillas', km: 'km con ellas', current: 'pares en uso', raced: 'carreras con su material',
    filters: { current: 'En uso', raced: 'Usadas en carreras', all: 'Todas' },
    shoes: 'Zapatillas', others: { bici: 'Bicicleta', natacion: 'Natación', otros: 'Otro material' },
    brands: 'Kilómetros por marca', since: 'Desde', uses: (n) => (n === 1 ? '1 salida' : `${n} salidas`), of: 'de', limit: 'Fin de su vida útil', retired: 'Retiradas',
    note: 'Mi opinión', races: 'Carreras', more: (n) => `y ${n} más`, less: 'Ver menos', updated: 'Datos de Garmin actualizados el',
  },
  en: {
    title: 'Gear', intro: 'The shoes and other gear I train and race with, and the kilometres on each item.',
    pairs: 'pairs of shoes', km: 'km in them', current: 'pairs in use', raced: 'races with their gear',
    filters: { current: 'In use', raced: 'Used in races', all: 'All' },
    shoes: 'Shoes', others: { bici: 'Cycling', natacion: 'Swimming', otros: 'Other gear' },
    brands: 'Kilometres by brand', since: 'Since', uses: (n) => (n === 1 ? '1 outing' : `${n} outings`), of: 'of', limit: 'End of its useful life', retired: 'Retired',
    note: 'My opinion', races: 'Races', more: (n) => `and ${n} more`, less: 'Show less', updated: 'Garmin data updated on',
  },
};

const SHOWN = 3;

function GearCard({ item, races, language, text }) {
  const [open, setOpen] = useState(false);
  const { nombre, nota, notaLang } = gearText(item, language);
  const shoes = item.tipo === 'zapatillas';
  const percent = item.limite ? Math.min(100, (item.km / item.limite) * 100) : 0;
  let status = null;
  if (shoes && item.hasta) status = text.retired;
  else if (shoes && reachedLimit(item)) status = text.limit;

  return (
    <li className="flex flex-col rounded-lg border border-line bg-surface p-5">
      <p className="text-sm text-accent-soft min-h-5">{item.marca}</p>
      <h3 className="text-lg font-bold">{nombre}</h3>
      <p className="mt-3">
        <span className="text-3xl font-bold text-ink">{formatNumber(item.km, language)}</span>
        <span className="text-muted"> km{shoes && item.limite && !status ? ` ${text.of} ${formatNumber(item.limite, language)}` : ''}</span>
      </p>
      {shoes && item.limite && (
        <div className="mt-2 h-2 rounded-full bg-raised overflow-hidden" aria-hidden="true">
          <div className={`h-full rounded-full ${status ? 'bg-muted' : 'bg-accent'}`} style={{ width: `${percent}%` }} />
        </div>
      )}
      <p className="text-sm text-muted mt-3">
        {text.since} {formatDate(item.desde, language, { month: 'short', year: 'numeric' })} · {text.uses(item.usos)}
        {status && ` · ${status}`}
      </p>
      {nota && (
        <div className="mt-4 border-l-2 border-accent pl-3">
          <p className="text-sm font-semibold text-ink">{text.note}</p>
          <p className="text-sm text-soft" lang={notaLang}>{nota}</p>
        </div>
      )}
      {races.length > 0 && (
        <div className="mt-4 pt-4 border-t border-line">
          <p className="text-sm font-semibold text-ink mb-1">{text.races} ({races.length})</p>
          <ul className="space-y-1 text-sm">
            {(open ? races : races.slice(0, SHOWN)).map((race) => (
              <li key={race.id}>
                <Link to={`/race/${race.id}`} className="text-soft hover:text-accent-soft">{localRace(race, language).title} <span className="text-muted">{race.date.slice(0, 4)}</span></Link>
              </li>
            ))}
          </ul>
          {races.length > SHOWN && (
            <button type="button" className="mt-1 text-sm text-accent-soft hover:text-ink" onClick={() => setOpen(!open)} aria-expanded={open}>
              {open ? text.less : text.more(races.length - SHOWN)}
            </button>
          )}
        </div>
      )}
    </li>
  );
}

GearCard.propTypes = {
  item: PropTypes.object.isRequired,
  races: PropTypes.array.isRequired,
  language: PropTypes.string.isRequired,
  text: PropTypes.object.isRequired,
};

function Gear() {
  const { language: selected } = useLanguage();
  const language = selected === 'es' ? 'es' : 'en';
  const text = TEXT[language];
  const data = useGear();
  const [filter, setFilter] = useState('current');

  const { shoes, others, brands, racesOf, raced } = useMemo(() => {
    const used = data.items.filter((item) => item.usos > 0);
    const map = new Map(used.map((item) => [item.id, racesWith(item, data)]));
    const pairs = used.filter((item) => item.tipo === 'zapatillas');
    const totals = {};
    pairs.forEach(({ marca, km }) => { totals[marca] = (totals[marca] ?? 0) + km; });
    return {
      shoes: pairs,
      others: Object.keys(TEXT.es.others).map((type) => [type, used.filter((item) => item.tipo === type)]).filter(([, list]) => list.length),
      brands: Object.entries(totals).sort((a, b) => b[1] - a[1]),
      racesOf: map,
      raced: new Set([...map.values()].flat().map((race) => race.id)).size,
    };
  }, [data]);

  const lists = {
    current: shoes.filter(inUse),
    raced: shoes.filter((item) => racesOf.get(item.id).length).sort((a, b) => racesOf.get(b.id).length - racesOf.get(a.id).length),
    all: shoes,
  };
  const figures = [
    [shoes.length, text.pairs],
    [shoes.reduce((total, item) => total + item.km, 0), text.km],
    [lists.current.length, text.current],
    [raced, text.raced],
  ];
  const grid = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3 items-start';
  const card = (item) => <GearCard key={item.id} item={item} races={racesOf.get(item.id)} language={language} text={text} />;

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <header className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold">{text.title}</h1>
        <p className="text-muted mt-3">{text.intro}</p>
      </header>

      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {figures.map(([value, label]) => (
          <div key={label} className="bg-surface rounded-lg p-5 flex flex-col-reverse justify-end">
            <dt className="text-muted text-sm mt-1">{label}</dt>
            <dd className="text-2xl md:text-3xl font-bold text-ink">{formatNumber(value, language)}</dd>
          </div>
        ))}
      </dl>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold">{text.shoes}</h2>
          <div className="flex flex-wrap gap-2">
            {Object.keys(lists).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => crossfade(() => setFilter(name))}
                className={`px-3 py-1.5 rounded-full border text-sm transition-colors ${filter === name ? 'border-accent bg-accent-tint text-ink' : 'border-line text-muted hover:text-ink'}`}
              >
                {text.filters[name]} ({lists[name].length})
              </button>
            ))}
          </div>
        </div>
        <ul className={`focus-list ${grid}`}>{lists[filter].map(card)}</ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">{text.brands}</h2>
        <ul className="focus-list bg-surface rounded-lg p-5 space-y-3">
          {brands.map(([brand, km]) => (
            <li key={brand} className="grid grid-cols-[7.5rem_minmax(0,1fr)_4rem] items-center gap-3 text-sm">
              <span className="text-soft">{brand}</span>
              <span className="h-3 rounded-r bg-accent" style={{ width: `${Math.max(0.5, (km / brands[0][1]) * 100)}%` }} />
              <span className="text-right text-ink font-semibold">{formatNumber(km, language)}</span>
            </li>
          ))}
        </ul>
      </section>

      {others.map(([type, list]) => (
        <section key={type}>
          <h2 className="text-2xl font-bold mb-6">{text.others[type]}</h2>
          <ul className={`focus-list ${grid}`}>{list.map(card)}</ul>
        </section>
      ))}

      <p className="text-sm text-muted text-center">
        {text.updated} {new Date(data.at).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-GB', { dateStyle: 'long' })}
      </p>
    </div>
  );
}

export default Gear;
