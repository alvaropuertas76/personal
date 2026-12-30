import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link, NavLink } from './Transitions';
import { NAV_LINKS } from '../utils/constants';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '../translations/LanguageContext.jsx';

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { t } = useLanguage(); // Obtener las traducciones

  // Handle scroll event for sticky header styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav className={`py-4 transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'}`}>
      <div className="flex items-center justify-between">        {/* Logo */}
        <div className="flex items-center space-x-4">
          <Link to="/" className="flex items-center">            <img 
              src="./assets/images/firma-clara.png" 
              alt="Álvaro Puertas Puñal" 
              className="w-10 h-10 rounded-full object-cover border-2 border-accent"
            />
            <span className="ml-2 text-lg font-semibold text-ink whitespace-nowrap hidden sm:block xl:hidden 2xl:block">Álvaro Puertas Puñal</span>
          </Link>
        </div>        {/* Desktop Navigation */}
        <div className="nav-dock hidden xl:flex items-center pl-6 space-x-3 2xl:space-x-4 text-[15px] 2xl:text-base whitespace-nowrap">
          {NAV_LINKS.map((link, index) => (
            link.children ? (
              <div key={index} className="dropdown relative group">
                <button className="flex items-center text-soft hover:text-accent-soft transition">
                  {t.navigation[link.key] || link.name}
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="dropdown-menu absolute left-0 mt-2 w-56 rounded-lg shadow-lg bg-surface ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                  <div className="focus-list py-1">
                    {link.children.map((child, childIndex) => (
                      <NavLink
                        key={childIndex}
                        to={child.path}
                        className={({ isActive }) => 
                          `block px-4 py-2 text-sm ${isActive ? 'text-accent-soft font-medium bg-accent-tint' : 'text-soft hover:bg-raised'}`
                        }
                      >
                        {t?.categories?.[child.key] || child.name}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            ) : (              <NavLink
                key={index}
                to={link.path}
                className={({ isActive }) => 
                  `text-soft hover:text-accent-soft transition ${isActive ? 'nav-link-active' : ''}`
                }
              >
                {t?.navigation?.[link.key] || link.name}
              </NavLink>
            )          ))}
          
          {/* Language Selector */}
          <div className="ml-4 flex items-center">
            <LanguageSelector />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="xl:hidden">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-soft focus:outline-none"
          >
            {isMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="xl:hidden mt-4 bg-surface border-t pt-4 animate-fade-in">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link, index) => (
              link.children ? (              <div key={index} className="space-y-2">
                  <div className="font-medium text-ink">{t?.navigation?.[link.key] || link.name}</div>
                  <div className="pl-4 border-l-2 border-line space-y-2">
                    {link.children.map((child, childIndex) => (
                      <NavLink
                        key={childIndex}
                        to={child.path}
                        className={({ isActive }) => 
                          `block text-sm ${isActive ? 'text-accent-soft font-medium' : 'text-muted'}`
                        }
                      >
                        {t?.categories?.[child.key] || child.name}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (                <NavLink
                  key={index}
                  to={link.path}
                  className={({ isActive }) => 
                    `block ${isActive ? 'text-accent-soft font-medium' : 'text-soft'}`
                  }
                >
                  {t?.navigation?.[link.key] || link.name}
                </NavLink>
              )
            ))}
              {/* Language Selector Mobile */}
            <div className="pt-3 mt-3 border-t border-line">
              <div className="flex items-center font-medium text-ink mb-2">
                {t?.common?.languageSelector || "Idioma"}
              </div>
              <div className="pl-1">
                <LanguageSelector />
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navigation;