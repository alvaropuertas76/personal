import { flushSync } from 'react-dom';

/** Aplica un cambio de estado (una pestaña, un filtro) fundiendo lo que había con lo nuevo. */
export function crossfade(update) {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}
