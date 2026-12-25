import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../translations/LanguageContext.jsx';

/**
 * Fotos a pantalla completa. Con el dedo se pasa de una a otra (scroll-snap),
 * y con teclado valen las flechas y Esc.
 * photos: [{ url, caption, credit }]. start: índice de la foto que se abre.
 */
function Lightbox({ photos, start, onClose }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const dialog = useRef(null);
  const strip = useRef(null);
  const [index, setIndex] = useState(start);

  useEffect(() => {
    const element = dialog.current;
    const { overflow } = document.body.style;
    element.showModal();
    strip.current.scrollLeft = start * strip.current.clientWidth;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      element.close();
    };
  }, [start]);

  const go = (to) => {
    const target = Math.max(0, Math.min(photos.length - 1, to));
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.current.scrollTo({ left: target * strip.current.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
  };

  const onKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    go(index + (event.key === 'ArrowRight' ? 1 : -1));
  };

  const arrow = 'absolute top-1/2 -translate-y-1/2 hidden md:flex w-12 h-12 items-center justify-center rounded-full bg-black/60 text-white text-2xl hover:bg-accent-strong disabled:opacity-30';
  const photo = photos[index];

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onKeyDown={onKeyDown}
      aria-label={es ? 'Fotos ampliadas' : 'Enlarged photos'}
      className="m-0 p-0 w-screen h-[100dvh] max-w-none max-h-none bg-black text-white overflow-hidden backdrop:bg-black"
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between px-4 py-2">
          <span className="tabular-nums" aria-live="polite">{photos.length > 1 && `${index + 1} / ${photos.length}`}</span>
          <button type="button" autoFocus onClick={onClose} aria-label={es ? 'Cerrar' : 'Close'} className="w-11 h-11 -mr-2 text-3xl leading-none hover:text-accent-soft">
            ×
          </button>
        </div>

        <div className="relative flex-1 min-h-0">
          <div
            ref={strip}
            onScroll={(event) => setIndex(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
            className="flex h-full overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {photos.map((item) => (
              <div key={item.url} className="w-full h-full shrink-0 snap-center snap-always">
                <img src={item.url} alt={item.caption} loading="lazy" className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
          {photos.length > 1 && (
            <>
              <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label={es ? 'Foto anterior' : 'Previous photo'} className={`${arrow} left-4`}>‹</button>
              <button type="button" onClick={() => go(index + 1)} disabled={index === photos.length - 1} aria-label={es ? 'Foto siguiente' : 'Next photo'} className={`${arrow} right-4`}>›</button>
            </>
          )}
        </div>

        <p className="px-4 py-4 text-center text-sm min-h-[4.5rem]">
          {photo?.caption}
          {photo?.credit && ` · ${es ? 'Foto' : 'Photo'}: ${photo.credit}`}
        </p>
      </div>
    </dialog>
  );
}

export default Lightbox;
