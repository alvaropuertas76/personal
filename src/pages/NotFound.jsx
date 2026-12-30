import { Link } from '../components/Transitions';
import { useLanguage } from '../translations/LanguageContext.jsx';

const TEXT = {
  es: { title: 'Página no encontrada', detail: 'La página que buscas ya no existe o ha cambiado de sitio.', home: 'Volver al inicio', calendar: 'Ver el calendario', races: '¿Buscas carreras? Están aquí:' },
  en: { title: 'Page not found', detail: 'The page you are looking for no longer exists or has moved.', home: 'Back to the homepage', calendar: 'View the calendar', races: 'Looking for races? They are here:' },
};

const CATEGORIES = [
  ['/marathons', 'marathons'], ['/ultramarathons', 'ultramarathons'],
  ['/staged-ultramarathons', 'stagedUltramarathons'], ['/triathlons', 'triathlons'],
];

function NotFound() {
  const { language, t } = useLanguage();
  const text = TEXT[language] ?? TEXT.en;
  return (
    <div className="min-h-screen flex items-center justify-center bg-page">
      <div className="max-w-lg w-full text-center p-6">
        <h1 className="mb-8">
          <span className="block text-9xl font-bold text-accent-soft">404</span>
          <span className="block text-3xl font-bold text-ink mt-2">{text.title}</span>
        </h1>
        <p className="text-muted mb-8">{text.detail}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/" className="px-6 py-3 bg-accent-strong text-white rounded-lg hover:bg-accent transition-colors">{text.home}</Link>
          <Link to="/calendar" className="px-6 py-3 border border-accent text-accent-soft rounded-lg hover:bg-accent-tint transition-colors">{text.calendar}</Link>
        </div>
        <p className="text-muted mt-12">{text.races}</p>
        <div className="flex flex-wrap justify-center gap-2 mt-3">
          {CATEGORIES.map(([path, key]) => (
            <Link key={path} to={path} className="px-4 py-2 bg-raised hover:bg-line rounded-full text-sm text-soft transition-colors">{t.categories[key]}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NotFound;
