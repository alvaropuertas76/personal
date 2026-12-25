import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../translations/LanguageContext.jsx';

// El dashboard es un archivo independiente con los datos de Garmin dentro.
// Para actualizarlo basta con sustituir public/mi-vida-deportiva.html
const DASHBOARD_URL = `${import.meta.env.BASE_URL}mi-vida-deportiva.html`;

function Statistics() {
  const { t, language } = useLanguage();
  const { hash } = useLocation();
  const [initialHash] = useState(hash); // /statistics#2017 abre ese año
  const [height, setHeight] = useState(null);
  const [presenting, setPresenting] = useState(false);
  const observers = useRef([]);

  const disconnect = () => {
    observers.current.forEach((observer) => observer.disconnect());
    observers.current = [];
  };

  useEffect(() => disconnect, []);

  const handleLoad = (event) => {
    disconnect();
    const doc = event.target.contentDocument;
    const content = doc?.querySelector('main');
    const slides = doc?.getElementById('show');
    if (!content || !slides) return;

    // La página crece con su contenido, sin doble barra de scroll
    const resize = new ResizeObserver(() => setHeight(content.offsetHeight));
    resize.observe(content);

    // El modo presentación ocupa toda la pantalla
    const present = new MutationObserver(() => setPresenting(!slides.hidden));
    present.observe(slides, { attributes: true, attributeFilter: ['hidden'] });

    observers.current = [resize, present];
  };

  return (
    <div style={{ background: '#0b0e14', minHeight: height ?? '100vh' }}>
      <iframe
        key={language}
        src={`${DASHBOARD_URL}?lang=${language}${initialHash}`}
        title={t.statistics.title}
        onLoad={handleLoad}
        className={presenting ? 'fixed inset-0 w-full border-0' : 'block w-full border-0'}
        style={presenting ? { height: '100dvh', zIndex: 60 } : { height: height ?? '100vh' }}
      />
    </div>
  );
}

export default Statistics;
