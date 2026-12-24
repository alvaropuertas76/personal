import { Link } from 'react-router-dom';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { useLiveData } from '../utils/liveData';
import { formatNumber } from '../utils/races';
// Totales del momento en que se publicó la web; los de la rama "datos" los sustituyen
import initial from 'virtual:sport-summary';

function SportSummary() {
  const { t, language } = useLanguage();
  const { data: summary } = useLiveData('resumen.json', initial);
  if (!summary) return null;

  const es = language === 'es';
  const format = (value) => formatNumber(Math.round(value), language);
  const figures = [
    [summary.km, t.statistics.summaryDistance],
    [summary.runKm, t.statistics.summaryRunning],
    [summary.hours, t.statistics.summaryHours],
    [summary.activities, t.statistics.summaryActivities],
  ];
  const year = summary.anio;

  return (
    <section className="py-16 bg-page">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-2">{t.statistics.summaryTitle}</h2>
        <p className="text-muted mb-12">
          {summary.from}–{summary.to}
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {figures.map(([value, label]) => (
            <div key={label} className="bg-surface rounded-lg p-6">
              <div className="text-3xl md:text-4xl font-bold text-ink mb-2">{format(value)}</div>
              <div className="text-accent-soft">{label}</div>
            </div>
          ))}
        </div>
        {year && (
          <p className="mt-8 text-lg">
            {es ? 'En' : 'In'} {year.anio}: <b className="text-ink">{format(year.km)} km</b>
            {es ? ', de ellos ' : ', of which '}
            <b className="text-ink">{format(year.runKm)} km</b> {es ? 'corriendo' : 'running'}
          </p>
        )}
        <Link
          to="/statistics"
          className="inline-block mt-10 px-6 py-3 bg-accent-strong hover:bg-accent text-white rounded-lg transition-colors"
        >
          {t.statistics.summaryLink}
        </Link>
      </div>
    </section>
  );
}

export default SportSummary;
