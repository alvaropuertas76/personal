import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from './Transitions';
import { MESSIER } from '../data/messier';
import { TYPE_NAMES } from '../utils/astronomy';
import { useLanguage } from '../translations/LanguageContext.jsx';

const TEXT = {
  es: {
    title: 'El reto Messier',
    intro: 'En el siglo XVIII, Charles Messier hizo una lista de manchas borrosas del cielo para no confundirlas con cometas. Hoy son 110 nebulosas, galaxias y cúmulos, y quiero fotografiarlos todos.',
    soon: 'Cada foto que suba irá marcando aquí su objeto. Pulsa un número para ver qué es.',
    help: 'En naranja, los que ya he fotografiado. Pulsa un número para ver qué es.',
    of: 'de', done: 'fotografiado', see: 'Ver mi foto', pending: 'Todavía sin foto',
  },
  en: {
    title: 'The Messier challenge',
    intro: 'In the 18th century, Charles Messier listed the blurry patches in the sky so as not to mistake them for comets. Today the list has 110 nebulae, galaxies and clusters, and I want to photograph them all.',
    soon: 'Each photo I add will mark its object here. Press a number to see what it is.',
    help: 'In orange, the ones I have photographed. Press a number to see what it is.',
    of: 'of', done: 'photographed', see: 'See my photo', pending: 'No photo yet',
  },
};

function MessierChallenge({ photos }) {
  const { language } = useLanguage();
  const text = TEXT[language];
  const [picked, setPicked] = useState(42);

  const photoOf = (number) => photos.find((photo) => photo.numbers.includes(number));
  const done = MESSIER.filter((item) => photoOf(item.number)).length;
  const item = MESSIER[picked - 1];
  const photo = photoOf(picked);

  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold mb-3">{text.title}</h2>
      <p className="max-w-3xl">{text.intro}</p>
      <div className="mt-6 rounded-lg bg-surface p-5 md:p-6">
        {done > 0 && (
          <div className="mb-5">
            <p><strong className="text-4xl font-extrabold text-ink">{done}</strong> {text.of} {MESSIER.length}</p>
            <div className="h-2 mt-3 rounded-full bg-raised overflow-hidden" aria-hidden="true">
              <div className="h-full bg-accent rounded-full" style={{ width: `${(done / MESSIER.length) * 100}%` }} />
            </div>
          </div>
        )}
        <p className="text-muted mb-4">{done > 0 ? text.help : text.soon}</p>
        <ul className="grid gap-1.5 grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))]">
          {MESSIER.map(({ number }) => {
            const got = Boolean(photoOf(number));
            return (
              <li key={number}>
                <button
                  type="button"
                  aria-pressed={picked === number}
                  aria-label={`M${number}${got ? `, ${text.done}` : ''}`}
                  onClick={() => setPicked(number)}
                  className={`w-full h-11 rounded-md text-sm tabular-nums ${got ? 'bg-accent-strong text-white font-semibold' : 'bg-raised text-soft'} ${picked === number ? 'ring-2 ring-ink' : ''}`}
                >
                  {number}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-lg" aria-live="polite">
          <strong className="text-ink">M{picked}{item.name && `, ${item.name[language]}`}</strong>
          <span className="block text-base text-muted">
            {[TYPE_NAMES[item.type][language], item.constellation[language], !photo && done > 0 && text.pending].filter(Boolean).join(' · ')}
          </span>
        </p>
        {photo && (
          <Link to={`/astronomy/${photo.id}`} className="inline-block mt-2 text-accent-soft underline underline-offset-4 hover:text-ink">{text.see}</Link>
        )}
      </div>
    </section>
  );
}

MessierChallenge.propTypes = { photos: PropTypes.arrayOf(PropTypes.object).isRequired };

export default MessierChallenge;
