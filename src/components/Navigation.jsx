import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link, NavLink } from './Transitions';
import LanguageSelector from './LanguageSelector';
import NavIcon from './NavIcon';
import { NAV_LINKS } from '../utils/constants';
import { useLanguage } from '../translations/LanguageContext.jsx';

const ZOOM = 0.45; // cuánto crece el icono que está justo bajo el ratón
const REACH = 2.2; // a cuántos iconos de distancia deja de notarse
const CAN_MAGNIFY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

/** Aumento como el del Dock: cada icono crece según lo cerca que esté el ratón. */
function magnify(event) {
  if (!window.matchMedia(CAN_MAGNIFY).matches) return;
  [...event.currentTarget.children].forEach((item) => {
    const box = item.getBoundingClientRect();
    const near = Math.max(0, 1 - Math.abs(event.clientX - box.left - box.width / 2) / (box.width * REACH));
    item.querySelector('svg').style.scale = 1 + ZOOM * near * near * (3 - 2 * near);
  });
}

function settle(event) {
  event.currentTarget.querySelectorAll('.dock-icon').forEach((icon) => { icon.style.scale = ''; });
}

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // El menú del móvil se cierra al cambiar de página
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const full = (link) => t.navigation[link.key] || link.name;
  const child = (link) => t.categories[link.key] || link.name;
  const inside = (path) => pathname === path || pathname.startsWith(`${path}/`);

  const face = (link) => (
    <>
      <NavIcon name={link.key} className="dock-icon w-[26px] h-[26px]" />
      <span>{t.navShort[link.key]}</span>
    </>
  );
  const look = (active) => `dock-item ${active ? 'dock-item-active' : 'text-soft hover:text-accent-soft'}`;

  return (
    <nav className={`transition-all duration-300 ${isScrolled ? 'py-1.5' : 'py-3'}`}>
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src="./assets/images/firma-clara.png"
            alt="Álvaro Puertas Puñal"
            className="w-10 h-10 rounded-full object-cover border-2 border-accent"
          />
          <span className="ml-2 text-lg font-semibold text-ink whitespace-nowrap hidden sm:block lg:hidden 2xl:block">Álvaro Puertas Puñal</span>
        </Link>

        {/* Ordenador: iconos con una palabra debajo */}
        <div className="hidden lg:flex flex-1 items-center justify-end gap-3 xl:gap-5">
          <div className="grid flex-1 max-w-[62rem] grid-cols-10" onMouseMove={magnify} onMouseLeave={settle}>
            {NAV_LINKS.map((link) => (
              link.children ? (
                <div key={link.key} className="dropdown relative flex justify-center">
                  <button type="button" aria-haspopup="true" className={look(link.children.some((one) => inside(one.path)))}>
                    {face(link)}
                  </button>
                  <div className="dropdown-menu absolute top-full left-1/2 -ml-28 w-56 pt-2 z-10">
                    <div className="focus-list py-1 rounded-lg border border-line bg-surface shadow-lg overflow-hidden">
                      <p className="px-4 pt-2 pb-1 text-sm text-muted">{full(link)}</p>
                      {link.children.map((one) => (
                        <NavLink
                          key={one.key}
                          to={one.path}
                          className={({ isActive }) => `flex items-center gap-3 px-4 py-2 text-sm ${isActive ? 'text-accent-soft font-medium bg-accent-tint' : 'text-soft hover:bg-raised'}`}
                        >
                          {one.icon && <NavIcon name={one.key} className="w-5 h-5" />}
                          {child(one)}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div key={link.key} className="flex justify-center">
                  <NavLink to={link.path} end={link.path === '/'} title={full(link)} className={({ isActive }) => look(isActive)}>
                    {face(link)}
                  </NavLink>
                </div>
              )
            ))}
          </div>
          <LanguageSelector />
        </div>

        {/* Móvil y tableta en vertical */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? t.common.closeMenu : t.common.openMenu}
          className="lg:hidden flex items-center justify-center w-11 h-11 -mr-2 text-soft"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
            <path d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden mt-3 border-t border-line pt-2 pb-3 max-h-[calc(100dvh-5rem)] overflow-y-auto animate-fade-in">
          <ul>
            {NAV_LINKS.map((link) => {
              const row = 'flex w-full items-center gap-4 min-h-[3rem] text-left text-lg';
              const active = link.children?.some((one) => inside(one.path));
              return (
                <li key={link.key}>
                  {link.children ? (
                    <details open={active} className="group">
                      <summary className={`${row} cursor-pointer list-none [&::-webkit-details-marker]:hidden ${active ? 'text-accent-soft' : 'text-ink'}`}>
                        <NavIcon name={link.key} />
                        <span className="flex-1">{full(link)}</span>
                        <svg className="h-5 w-5 text-muted transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M7 10l5 5 5-5" />
                        </svg>
                      </summary>
                      <div className="ml-10 mb-2">
                        {link.children.map((one) => (
                          <NavLink
                            key={one.key}
                            to={one.path}
                            className={({ isActive }) => `flex items-center gap-3 min-h-[2.75rem] px-3 rounded-lg ${isActive ? 'bg-accent-tint text-accent-soft font-medium' : 'text-soft'}`}
                          >
                            {one.icon && <NavIcon name={one.key} className="w-5 h-5" />}
                            {child(one)}
                          </NavLink>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <NavLink to={link.path} end={link.path === '/'} className={({ isActive }) => `${row} ${isActive ? 'text-accent-soft' : 'text-ink'}`}>
                      <NavIcon name={link.key} />
                      {full(link)}
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-2 pt-4 border-t border-line"><LanguageSelector /></div>
        </div>
      )}
    </nav>
  );
}

export default Navigation;
