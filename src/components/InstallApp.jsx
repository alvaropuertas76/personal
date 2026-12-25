import { useEffect, useState } from 'react';
import { useLanguage } from '../translations/LanguageContext.jsx';

const isInstalled = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

/** Botón para instalar la web (Android y ordenador) o cómo hacerlo en iPhone y iPad. */
function InstallApp() {
  const es = useLanguage().language === 'es';
  const [prompt, setPrompt] = useState(null);

  useEffect(() => {
    const offer = (event) => {
      event.preventDefault();
      setPrompt(event);
    };
    const done = () => setPrompt(null);
    window.addEventListener('beforeinstallprompt', offer);
    window.addEventListener('appinstalled', done);
    return () => {
      window.removeEventListener('beforeinstallprompt', offer);
      window.removeEventListener('appinstalled', done);
    };
  }, []);

  if (isInstalled()) return null;

  if (prompt) {
    return (
      <button
        type="button"
        onClick={() => {
          prompt.prompt();
          setPrompt(null);
        }}
        className="mt-6 px-5 py-2.5 rounded-lg border border-line text-white hover:border-accent"
      >
        {es ? 'Instalar esta web como app' : 'Install this site as an app'}
      </button>
    );
  }

  return isApple ? (
    <p className="mt-6 text-sm text-soft">
      {es
        ? 'Para tenerla como app: pulsa Compartir y luego «Añadir a pantalla de inicio».'
        : 'To use it as an app: tap Share, then “Add to Home Screen”.'}
    </p>
  ) : null;
}

export default InstallApp;
