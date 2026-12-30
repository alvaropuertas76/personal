import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Link } from './Transitions';
import Navigation from './Navigation';
import GoogleAnalytics from './GoogleAnalytics';
import InstallApp from './InstallApp';
import ScrollToTop from './ScrollToTop';
import { SOCIAL_LINKS } from '../utils/constants';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { pageTitle } from '../utils/pageMeta';

const FOOTER = {
  es: {
    about: 'Arquitecto de software y deportista de resistencia. Me gusta poner a prueba los límites, en la tecnología y en el deporte.',
    links: 'Enlaces rápidos', contact: 'Contacto',
    write: 'Escríbeme si quieres hablar de un proyecto o de una carrera.',
    rights: 'Todos los derechos reservados.', powered: '¡Impulsada por mí!',
  },
  en: {
    about: 'Software architect and endurance athlete. I like testing limits, in technology and in sport.',
    links: 'Quick links', contact: 'Contact',
    write: 'Get in touch if you want to talk about a project or a race.',
    rights: 'All rights reserved.', powered: 'Powered by Me!!!',
  },
};

function Layout() {
  const { t, language } = useLanguage();
  const footer = FOOTER[language] ?? FOOTER.en;
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = pageTitle(pathname, language);
  }, [pathname, language]);

  const analyticsId = 'G-FSH0GKBKEB'; // Reemplaza con tu ID de Google Analytics

  return (
    <div className="flex flex-col min-h-screen bg-page text-soft">
      {/* Google Analytics */}
      <GoogleAnalytics measurementId={analyticsId} />

      {/* Header */}
      <header className="site-header sticky top-0 z-50 bg-surface border-b border-line shadow-md">
        <div className="container mx-auto px-4">
          <Navigation />
        </div>
      </header>

      {/* Main Content */}
      <ScrollToTop />
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-deep text-white py-12">
        <div className="container mx-auto px-4">          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: About */}
            <div>
              <h3 className="text-xl font-bold mb-4">Álvaro Puertas Puñal</h3>
              <p className="text-soft mb-4">
                {footer.about}
              </p>
              <div className="icon-dock flex space-x-4">
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-soft hover:text-white transition">
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-soft hover:text-white transition">
                  <i className="fab fa-github text-xl"></i>
                </a>
                <a href={SOCIAL_LINKS.strava} target="_blank" rel="noopener noreferrer" aria-label="Strava" className="text-soft hover:text-white transition">
                  <i className="fab fa-strava text-xl"></i>
                </a>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-soft hover:text-white transition">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4">{footer.links}</h3>
              <ul className="focus-list space-y-2">
                <li>
                  <Link to="/" className="text-soft hover:text-white transition">{t.navigation.home}</Link>
                </li>
                <li>
                  <Link to="/calendar" className="text-soft hover:text-white transition">{t.navigation.calendar}</Link>
                </li>
                <li>
                  <Link to="/professional" className="text-soft hover:text-white transition">{t.navigation.professionalLife}</Link>
                </li>
                <li>
                  <Link to="/statistics" className="text-soft hover:text-ink transition">{t.navigation.statistics}</Link>
                </li>
                <li>
                  <Link to="/next-challenges" className="text-soft hover:text-white transition">{t.navigation.nextChallenges}</Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div>
              <h3 className="text-xl font-bold mb-4">{footer.contact}</h3>
              <p className="text-soft mb-2">
                {footer.write}
              </p>
              <p className="text-soft">
                <i className="fas fa-envelope mr-2"></i>
                alvaropuertas76@gmail.com
              </p>
              <InstallApp />
            </div>
          </div>          <div className="border-t border-line mt-8 pt-8 text-center text-muted">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p>&copy; {new Date().getFullYear()} Álvaro Puertas Puñal. {footer.rights}</p>
              <div className="mt-4 md:mt-0">
                <p className="text-sm">{footer.powered}</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;