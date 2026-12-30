import { useEffect, useRef, useState } from 'react';
import ArchitectureDiagram from './ArchitectureDiagram';
import { ARCHITECTURES } from '../data/architectures';
import { useLanguage } from '../translations/LanguageContext.jsx';

const SECONDS = 9;
const TOTAL = ARCHITECTURES.length;

/** Carrusel de esquemas de arquitectura. Avanza solo y se detiene al señalarlo o al elegir uno. */
function ArchitectureCarousel() {
  const { language: selected } = useLanguage();
  const es = selected === 'es';
  const language = es ? 'es' : 'en';
  const [current, setCurrent] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [stopped, setStopped] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const touch = useRef(null);
  const tabs = useRef(null);

  useEffect(() => {
    if (hovering || stopped) return undefined;
    const timer = setInterval(() => setCurrent((index) => (index + 1) % TOTAL), SECONDS * 1000);
    return () => clearInterval(timer);
  }, [hovering, stopped]);

  // En el móvil, la pestaña activa se mantiene a la vista
  useEffect(() => {
    const strip = tabs.current;
    const tab = strip.children[current];
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [current]);

  const go = (index) => {
    setStopped(true);
    setCurrent((index + TOTAL) % TOTAL);
  };

  const endTouch = (event) => {
    if (!touch.current) return;
    const { clientX, clientY } = event.changedTouches[0];
    const x = clientX - touch.current.x;
    const y = clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) go(current - Math.sign(x));
  };

  const arrow = 'hidden md:flex absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 items-center justify-center rounded-full bg-raised text-ink text-2xl leading-none hover:bg-accent-strong';

  return (
    <div
      role="group"
      aria-roledescription={es ? 'carrusel' : 'carousel'}
      aria-label={es ? 'Esquemas de arquitectura' : 'Architecture diagrams'}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div ref={tabs} className="relative flex gap-2 md:justify-center overflow-x-auto py-2 -my-2 mb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {ARCHITECTURES.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === current}
            onClick={() => go(index)}
            className={`px-4 py-2 rounded-full border whitespace-nowrap ${index === current ? 'bg-accent-strong border-accent-strong text-white' : 'border-line text-soft hover:border-accent'}`}
          >
            {item.tab[language]}
          </button>
        ))}
      </div>

      <div
        className="relative rounded-lg bg-deep border border-line overflow-hidden"
        onTouchStart={(event) => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
        onTouchEnd={endTouch}
      >
        <div className="grid">
          {ARCHITECTURES.map((item, index) => {
            const active = index === current;
            return (
              <article
                key={item.id}
                aria-hidden={!active}
                className={`[grid-area:1/1] flex flex-col p-4 pt-6 md:px-16 lg:px-20 md:py-8 transition-[opacity,visibility] duration-700 ${active ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
              >
                <h3 className="text-2xl md:text-3xl font-bold md:text-center">{item.title[language]}</h3>
                <p className="mt-3 text-soft md:text-center md:text-lg max-w-3xl md:mx-auto">{item.text[language]}</p>
                <div className="flex-1 flex items-center justify-center py-6">
                  <div className="hidden md:block w-full max-w-5xl"><ArchitectureDiagram item={item} language={language} animated={active} /></div>
                  <div className="md:hidden w-full max-w-md"><ArchitectureDiagram item={item} language={language} animated={active} tall /></div>
                </div>
                <ul className="flex flex-wrap md:justify-center gap-2">
                  {item.tags.map((tag) => <li key={tag.es} className="px-3 py-1 rounded bg-surface text-sm text-soft">{tag[language]}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
        <button type="button" onClick={() => go(current - 1)} aria-label={es ? 'Esquema anterior' : 'Previous diagram'} className={`${arrow} left-3`}>‹</button>
        <button type="button" onClick={() => go(current + 1)} aria-label={es ? 'Esquema siguiente' : 'Next diagram'} className={`${arrow} right-3`}>›</button>
      </div>
      <p className="mt-3 text-sm text-muted md:text-center">
        {es
          ? 'Esquemas simplificados del tipo de sistemas con los que trabajo. No reproducen los de ninguna empresa.'
          : 'Simplified diagrams of the kind of systems I work with. They do not reproduce those of any company.'}
      </p>
    </div>
  );
}

export default ArchitectureCarousel;
