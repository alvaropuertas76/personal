import { Link } from 'react-router-dom';
import { useLanguage } from '../translations/LanguageContext.jsx';
// Totales calculados al compilar a partir de public/mi-vida-deportiva.html
import summary from 'virtual:sport-summary';

function SportSummary() {
  const { t, language } = useLanguage();
  if (!summary) return null;

  const format = (value) =>
    Math.round(value).toLocaleString(language === 'es' ? 'es-ES' : 'en-GB', { useGrouping: 'always' });

  const figures = [
    [summary.km, t.statistics.summaryDistance],
    [summary.runKm, t.statistics.summaryRunning],
    [summary.hours, t.statistics.summaryHours],
    [summary.activities, t.statistics.summaryActivities],
  ];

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
        <Link
          to="/statistics"
          className="inline-block mt-12 px-6 py-3 bg-accent-strong hover:bg-accent text-white rounded-lg transition-colors"
        >
          {t.statistics.summaryLink}
        </Link>
      </div>
    </section>
  );
}

export default SportSummary;
