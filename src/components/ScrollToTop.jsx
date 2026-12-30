import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const PAUSE = 120; // ms sin eventos de rueda: el gesto y su inercia han terminado
const top = () => window.scrollTo({ top: 0, behavior: 'instant' });

let lastWheel = -Infinity;

/**
 * Cada página se abre arriba del todo, también al volver atrás o al recargar.
 * Si se pulsa un enlace mientras la página aún se desliza por la inercia del
 * trackpad, se queda arriba hasta que ese deslizamiento acaba.
 * Cambiar solo los parámetros de la dirección (una pestaña, un filtro) no mueve la página.
 */
function ScrollToTop() {
  const { key, pathname, search } = useLocation();
  const previous = useRef({});

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const onWheel = () => { lastWheel = performance.now(); };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, []);

  useLayoutEffect(() => {
    const onlySearch = previous.current.pathname === pathname && previous.current.search !== search;
    previous.current = { pathname, search };
    if (onlySearch) return undefined;

    top();
    const start = performance.now();
    let frame = 0;
    const stop = () => cancelAnimationFrame(frame);
    const hold = () => {
      const now = performance.now();
      if (now - start > 2000 || now - Math.max(lastWheel, start) > PAUSE) return;
      if (window.scrollY > 0) top();
      frame = requestAnimationFrame(hold);
    };
    frame = requestAnimationFrame(hold);
    // Quien toca la pantalla, el ratón o el teclado manda
    const events = ['touchstart', 'pointerdown', 'keydown'];
    events.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    return () => {
      stop();
      events.forEach((name) => window.removeEventListener(name, stop));
    };
  }, [key, pathname, search]);

  return null;
}

export default ScrollToTop;
