import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Flag from './Flag';
import { useLanguage } from '../translations/LanguageContext.jsx';

const LANGUAGES = [['es', 'Español'], ['en', 'English']];

function LanguageSelector() {
  const { language, changeLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const menu = useRef(null);

  const choose = (code) => {
    changeLanguage(code);
    setIsOpen(false);
  };

  // Se cierra con Escape o al pulsar fuera
  useEffect(() => {
    if (!isOpen) return undefined;
    const close = (event) => {
      if (event.key === 'Escape' || (event.type === 'pointerdown' && !menu.current.contains(event.target))) setIsOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [isOpen]);

  return (
    <div className="flex items-center space-x-4">
      <div className="relative" ref={menu}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1.5 rounded-full border border-line py-1 pl-1 pr-2.5 text-sm font-medium text-soft hover:border-accent hover:text-ink transition-colors"
          aria-label={language === 'es' ? 'Cambiar idioma: Español' : 'Change language: English'}
          aria-expanded={isOpen}
        >
          <Flag language={language} />
          {language.toUpperCase()}
        </button>

        {isOpen && (
          <div className="absolute left-0 xl:left-auto xl:right-0 mt-2 w-40 rounded-md border border-line bg-surface py-1 shadow-lg z-50">
            {LANGUAGES.map(([code, name]) => (
              <button
                key={code}
                type="button"
                lang={code}
                onClick={() => choose(code)}
                className={`flex items-center gap-3 px-4 py-2 text-sm w-full text-left ${language === code ? 'bg-accent-tint text-accent-soft font-medium' : 'text-soft hover:bg-raised'}`}
              >
                <Flag language={code} />
                {name}
              </button>
            ))}
          </div>
        )}
      </div>
      <Link to="/private" className="text-soft hover:text-accent-soft transition text-sm font-medium">
        {t?.common?.private || 'Privado'}
      </Link>
    </div>
  );
}

export default LanguageSelector;
