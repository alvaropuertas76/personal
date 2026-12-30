import { useState } from 'react';
import { Link } from '../components/Transitions';
import Lightbox from '../components/Lightbox';
import { EQUIPMENT_SOURCE, GROUPS, MAX_KG, MIN_KCAL, OPTIONAL, REQUIRED } from '../data/equipment';
import { crossfade } from '../utils/crossfade';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { liveUrl, useLiveData } from '../utils/liveData';
import { formatNumber } from '../utils/races';

/**
 * Material obligatorio de Atacama y lo que lleva Álvaro. Lo suyo se lee de mochila.json,
 * en la rama "datos", por número de la lista. Las fotos están en la carpeta mochila/:
 * { "4": [{ "nombre": "...", "nombreEn": "...", "gramos": 650, "cantidad": 1, "kcal": 0, "puesto": false, "foto": "saco.jpg", "nota": "...", "notaEn": "..." }] }
 */
function Backpack() {
  const { language } = useLanguage();
  const es = language === 'es';
  const { data } = useLiveData('mochila.json');
  const [filter, setFilter] = useState('all');
  const [opened, setOpened] = useState(null);

  const carried = data ?? {};
  const mine = (item) => carried[item.number] ?? [];
  const total = (list, field) => list.reduce((sum, thing) => sum + (thing[field] ?? 0) * (thing.cantidad ?? 1), 0);
  const things = [...REQUIRED, ...OPTIONAL].flatMap(mine);
  const ready = REQUIRED.filter((item) => mine(item).length).length;
  const packed = total(things.filter((thing) => !thing.puesto), 'gramos');
  const worn = total(things.filter((thing) => thing.puesto), 'gramos');
  const kcal = total(things, 'kcal');
  const kg = (grams) => `${formatNumber(grams / 1000, language, 2)} kg`;
  const weight = (grams) => (grams >= 1000 ? kg(grams) : `${formatNumber(grams, language)} g`);
  const name = (thing) => (es ? thing.nombre : thing.nombreEn ?? thing.nombre);
  const note = (thing) => (es ? thing.nota : thing.notaEn ?? thing.nota);

  const gallery = things.filter((thing) => thing.foto).map((thing) => ({
    url: liveUrl(`mochila/${thing.foto}`),
    caption: [name(thing), thing.gramos && weight(thing.gramos)].filter(Boolean).join(' · '),
  }));
  const open = (thing) => setOpened(gallery.findIndex((photo) => photo.url === liveUrl(`mochila/${thing.foto}`)));

  const filters = [
    ['all', es ? 'Todo' : 'All'],
    ['ready', es ? 'Lo que ya tengo' : 'What I have'],
    ['missing', es ? 'Lo que falta' : 'Still missing'],
  ];
  const visible = (item) => filter === 'all' || (filter === 'ready') === mine(item).length > 0;

  const choice = (thing) => (
    <li key={`${thing.nombre}${thing.foto ?? ''}`} className="mt-4">
      {thing.foto && (
        <button type="button" onClick={() => open(thing)} aria-label={`${es ? 'Ampliar' : 'Enlarge'}: ${name(thing)}`} className="block w-full cursor-zoom-in mb-3">
          <img src={liveUrl(`mochila/${thing.foto}`)} alt="" loading="lazy" className="w-full h-64 object-cover rounded-lg bg-deep" />
        </button>
      )}
      <span className="flex flex-wrap items-baseline justify-between gap-x-4">
        <strong className="text-ink">{thing.cantidad > 1 && `${thing.cantidad} × `}{name(thing)}</strong>
        {thing.gramos > 0 && <span className="text-accent-soft font-semibold tabular-nums">{weight(thing.gramos * (thing.cantidad ?? 1))}</span>}
      </span>
      {(note(thing) || thing.puesto || thing.kcal > 0) && (
        <span className="block text-sm text-soft">
          {[thing.puesto && (es ? 'Puesto' : 'Worn'), thing.kcal > 0 && `${formatNumber(thing.kcal * (thing.cantidad ?? 1), language)} kcal`, note(thing)].filter(Boolean).join(' · ')}
        </span>
      )}
    </li>
  );

  const card = (item) => {
    const list = mine(item);
    return (
      <li key={item.number} className={`rounded-lg p-5 ${list.length ? 'bg-surface' : 'border border-dashed border-line'}`}>
        <div className="grid grid-cols-[2rem_minmax(0,1fr)_auto] gap-x-3">
          <span className="text-muted tabular-nums pt-0.5">{item.number}</span>
          <div>
            <h3 className="text-lg font-bold text-ink">{item[language]}</h3>
            {item.need && <p className="text-soft">{item.need[language]}</p>}
          </div>
          {list.length > 0 && (
            <span className="text-accent-soft"><i className="fas fa-check" aria-hidden="true" /><span className="sr-only">{es ? 'Listo' : 'Ready'}</span></span>
          )}
        </div>
        {list.length > 0 && <ul>{list.map(choice)}</ul>}
      </li>
    );
  };

  const chosenExtras = OPTIONAL.filter((item) => mine(item).length);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-3">{es ? 'Mi mochila de Atacama' : 'My Atacama backpack'}</h1>
      <p className="text-lg max-w-3xl">
        {es
          ? 'En la Atacama Crossing cada uno carga con lo suyo durante los siete días: ropa, saco, botiquín y toda la comida. La organización pone el agua y la tienda, y exige llevar estas 35 cosas. Aquí iré enseñando lo que he elegido para cada una.'
          : 'At the Atacama Crossing everyone carries their own kit for all seven days: clothes, sleeping bag, first aid and all their food. The organisers provide water and a tent, and require these 35 items. Here I will show what I have chosen for each one.'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div className="bg-surface rounded-lg p-5">
          <p className="text-muted">{es ? 'Material elegido' : 'Items chosen'}</p>
          <p className="mt-1"><strong className="text-4xl font-extrabold text-ink">{ready}</strong> {es ? 'de' : 'of'} {REQUIRED.length}</p>
          <div className="h-2 mt-4 rounded-full bg-raised overflow-hidden" aria-hidden="true">
            <div className="h-full bg-accent rounded-full" style={{ width: `${(ready / REQUIRED.length) * 100}%` }} />
          </div>
        </div>
        <div className="bg-surface rounded-lg p-5">
          <p className="text-muted">{es ? 'Peso de la mochila, sin agua' : 'Pack weight, without water'}</p>
          <p className="mt-1">
            <strong className="text-4xl font-extrabold text-ink">{packed ? kg(packed) : es ? 'Por pesar' : 'To be weighed'}</strong>
          </p>
          <p className="mt-3 text-sm text-muted">
            {es ? `Recomiendan no pasar de ${MAX_KG} kg.` : `The advice is to stay under ${MAX_KG} kg.`}
            {worn > 0 && ` ${es ? 'Aparte, lo que llevo puesto:' : 'On top of that, what I wear:'} ${kg(worn)}.`}
          </p>
        </div>
        <div className="bg-surface rounded-lg p-5">
          <p className="text-muted">{es ? 'Comida' : 'Food'}</p>
          <p className="mt-1"><strong className="text-4xl font-extrabold text-ink">{kcal ? formatNumber(kcal, language) : es ? 'Por elegir' : 'To be chosen'}</strong> {kcal > 0 && 'kcal'}</p>
          <p className="mt-3 text-sm text-muted">{es ? `Mínimo obligatorio: ${formatNumber(MIN_KCAL, language)} kcal.` : `Required minimum: ${formatNumber(MIN_KCAL, language)} kcal.`}</p>
        </div>
      </div>

      {ready > 0 && ready < REQUIRED.length && (
        <div className="flex gap-2 mt-8 overflow-x-auto" role="group" aria-label={es ? 'Filtrar' : 'Filter'}>
          {filters.map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => crossfade(() => setFilter(key))}
              className={`px-4 py-2 rounded-full border whitespace-nowrap ${filter === key ? 'bg-accent-strong border-accent-strong text-white' : 'border-line text-soft hover:border-accent'}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {GROUPS.map((group) => {
        const items = group.items.filter(visible);
        const grams = total(group.items.flatMap(mine), 'gramos');
        return items.length > 0 && (
          <section key={group.id} className="mt-12">
            <h2 className="flex flex-wrap items-baseline justify-between gap-x-4 text-2xl font-bold mb-4">
              {group[language]}
              {grams > 0 && <span className="text-lg font-semibold text-muted tabular-nums">{weight(grams)}</span>}
            </h2>
            <ul className="focus-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">{items.map(card)}</ul>
          </section>
        );
      })}

      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-2">{es ? 'Material opcional' : 'Optional items'}</h2>
        <p className="text-muted mb-4">{es ? 'No hace falta llevarlo, y aconsejan coger lo mínimo.' : 'Not required, and the advice is to keep it to a minimum.'}</p>
        {chosenExtras.length > 0 && <ul className="focus-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start mb-5">{chosenExtras.map(card)}</ul>}
        <ul className="focus-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-2">
          {OPTIONAL.filter((item) => !mine(item).length).map((item) => (
            <li key={item.number}><span className="inline-block w-8 text-muted tabular-nums">{item.number}</span>{item[language]}</li>
          ))}
        </ul>
      </section>

      <p className="mt-12 text-sm text-muted max-w-3xl">
        {es
          ? 'Es un resumen de la lista de 2027, con su misma numeración. Si vas a correrla, guíate por el '
          : 'This is a summary of the 2027 list, with the same numbering. If you are racing, follow the '}
        <a href={EQUIPMENT_SOURCE} target="_blank" rel="noopener noreferrer" className="text-accent-soft underline underline-offset-4">
          {es ? 'documento oficial de RacingThePlanet' : 'official RacingThePlanet document'}
        </a>
        .
      </p>
      <p className="mt-6">
        <Link to="/next-goal" className="text-accent-soft underline underline-offset-4 hover:text-ink">{es ? 'Ver cómo va la preparación' : 'See how training is going'}</Link>
      </p>

      {opened !== null && <Lightbox photos={gallery} start={opened} onClose={() => setOpened(null)} />}
    </div>
  );
}

export default Backpack;
