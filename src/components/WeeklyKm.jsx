import { useState } from 'react';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { formatDate, formatNumber } from '../utils/races';

/** Kilómetros de carrera por semana. weeks: [{ start, done, plan, race, current }] */
function WeeklyKm({ weeks }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const [active, setActive] = useState(() => Math.max(0, weeks.findIndex((week) => week.current)));
  const top = Math.ceil(Math.max(...weeks.flatMap((week) => [week.done, week.plan ?? 0]), 40) / 20) * 20;
  const km = (value) => `${formatNumber(value, language, 1)} km`;
  const week = weeks[active];

  const summary = (item) =>
    [
      item.done > 0 && `${km(item.done)}${item.current ? (es ? ' hasta ahora' : ' so far') : ''}`,
      item.plan > 0 && `${es ? 'previstos' : 'planned'}: ${km(item.plan)}`,
      item.race,
    ].filter(Boolean).join(' · ') || (item.past ? (es ? 'Sin correr' : 'No running') : es ? 'Aún sin plan' : 'No plan yet');
  const title = (item) => `${es ? 'Semana del' : 'Week of'} ${formatDate(item.start, language, { day: 'numeric', month: 'long' })}`;

  return (
    <div className="bg-surface rounded-lg p-4 md:p-6">
      <p className="mb-4 min-h-[3.25rem]" aria-live="polite">
        <span className="block text-muted">{title(week)}</span>
        <strong className="text-lg text-ink">{summary(week)}</strong>
      </p>
      <div className="flex gap-2">
        <div className="relative w-9 shrink-0 h-56 text-xs text-muted text-right">
          {[top, top / 2, 0].map((value) => (
            <span key={value} className="absolute right-0 -translate-y-1/2" style={{ top: `${(1 - value / top) * 100}%` }}>{value}</span>
          ))}
        </div>
        <div className="relative flex-1 min-w-0">
          {[0, 50, 100].map((value) => (
            <div key={value} className="absolute inset-x-0 border-t border-line" style={{ top: `${value * 2.24}px` }} />
          ))}
          <div className="relative flex h-56 gap-[2px] md:gap-1.5">
            {weeks.map((item, index) => (
              <button
                key={item.start}
                type="button"
                aria-label={`${title(item)}: ${summary(item)}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                onPointerEnter={() => setActive(index)}
                className={`relative flex-1 min-w-0 h-full rounded-t ${index === active ? 'bg-white/10' : ''}`}
              >
                {item.plan > item.done && (
                  <span className="absolute inset-x-0 bottom-0 rounded-t border border-dashed border-muted" style={{ height: `${(item.plan / top) * 100}%` }} />
                )}
                <span className="absolute inset-x-0 bottom-0 rounded-t bg-accent" style={{ height: `${(item.done / top) * 100}%` }} />
                {item.race && <i className="fas fa-flag-checkered absolute inset-x-0 bottom-2 text-center text-[10px] md:text-base text-white" aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">
        <span className="inline-block w-3 h-3 rounded-sm bg-accent mr-1.5 align-middle" />{es ? 'Corridos' : 'Done'}
        <span className="inline-block w-3 h-3 rounded-sm border border-dashed border-muted ml-5 mr-1.5 align-middle" />{es ? 'Previstos' : 'Planned'}
        <i className="fas fa-flag-checkered text-ink ml-5 mr-1.5" aria-hidden="true" />{es ? 'Carrera' : 'Race'}
      </p>
    </div>
  );
}

export default WeeklyKm;
