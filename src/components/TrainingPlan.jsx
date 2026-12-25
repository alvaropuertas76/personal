import { useLiveData } from '../utils/liveData';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { formatDate, formatNumber } from '../utils/races';

/** Plan y entrenos reales: la hoja de Google Sheets más Garmin, actualizados a diario. */
function TrainingPlan() {
  const { language } = useLanguage();
  const es = language === 'es';
  const { data, loading } = useLiveData('entrenamiento.json');
  const km = (value) => `${formatNumber(value, language, 1)} km`;

  if (!data) {
    return (
      <p className="bg-surface rounded-lg p-8 text-center text-muted">
        {loading
          ? es ? 'Cargando el entrenamiento...' : 'Loading training data...'
          : es ? 'Ahora mismo no se puede cargar el entrenamiento. Prueba dentro de un rato.' : 'Training data is not available right now. Please try again later.'}
      </p>
    );
  }

  const [week, ...next] = data.semanas;
  const percent = (done, plan) => (plan ? Math.round((done / plan) * 100) : 0);
  const targets = [
    [es ? 'Carrera esta semana' : 'Running this week', week.hechos, week.plan],
    [es ? `Carrera en ${data.anio}` : `Running in ${data.anio}`, data.anual.hechos, data.anual.plan],
  ].filter(([, , plan]) => plan > 0);
  const most = Math.max(...data.historial.flatMap((item) => [item.plan, item.hechos]), 1);

  const weekTable = (item, showDone) => (
    <div className="bg-surface rounded-lg overflow-hidden" key={item.inicio}>
      <h3 className="font-semibold text-lg p-5 pb-3">
        {es ? 'Semana del' : 'Week of'} {formatDate(item.inicio, language, { day: 'numeric', month: 'long' })}
        <span className="text-muted font-normal"> · {km(item.plan)} {es ? 'previstos' : 'planned'}</span>
      </h3>
      <ul>
        {item.dias.map((day) => (
          <li key={day.fecha} className={`border-t border-line px-5 py-3 grid grid-cols-[4.5rem_minmax(0,1fr)] sm:grid-cols-[8rem_minmax(0,1fr)_auto] gap-x-4 gap-y-1 ${day.fecha === data.hoy ? 'bg-accent-tint' : ''}`}>
            <span className="text-ink font-medium">
              <span className="hidden sm:inline capitalize">{formatDate(day.fecha, language, { weekday: 'long' })} </span>
              <span className="sm:hidden capitalize">{formatDate(day.fecha, language, { weekday: 'short' })} </span>
              {Number(day.fecha.slice(8))}
            </span>
            <span className="text-soft">{(es ? day.texto : day.textoEn ?? day.texto) || (es ? 'Descanso' : 'Rest')}</span>
            <span className="col-start-2 sm:col-start-3 sm:text-right text-sm text-muted">
              {day.plan > 0 && <>{km(day.plan)}</>}
              {showDone && day.hecho.length > 0 && (
                <span className="block text-ink font-semibold">
                  {day.hecho.map((done) => (done.km ? `${es ? done.deporte : { Carrera: 'Run', Bici: 'Bike', Natación: 'Swim' }[done.deporte]} ${km(done.km)}` : es ? 'Fuerza' : 'Strength')).join(' + ')}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {targets.map(([label, done, plan]) => (
          <div key={label} className="bg-surface rounded-lg p-6">
            <h3 className="font-semibold text-lg">{label}</h3>
            <p className="mt-2 mb-3">
              <span className="text-3xl font-bold text-ink">{km(done)}</span>{' '}
              <span className="text-muted">{es ? 'de' : 'of'} {km(plan)}</span>
            </p>
            <div className="w-full bg-raised rounded-full h-2.5 overflow-hidden" role="progressbar" aria-valuenow={percent(done, plan)} aria-valuemin="0" aria-valuemax="100" aria-label={label}>
              <div className="bg-accent h-full rounded-full" style={{ width: `${Math.min(percent(done, plan), 100)}%` }}></div>
            </div>
            <p className="mt-2 text-sm text-muted">{percent(done, plan)}{es ? ' %' : '%'} {es ? 'del plan' : 'of plan'}</p>
          </div>
        ))}
      </div>

      {weekTable(week, true)}

      {data.historial.length > 1 && (
        <div className="bg-surface rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-1">{es ? 'Últimas semanas de carrera' : 'Recent running weeks'}</h3>
          <p className="text-sm text-muted mb-5">
            <span className="inline-block w-3 h-3 rounded-sm bg-accent mr-1.5"></span>{es ? 'Hecho' : 'Done'}
            <span className="inline-block w-3 h-3 rounded-sm bg-[#3a4358] ml-4 mr-1.5"></span>{es ? 'Previsto' : 'Planned'}
          </p>
          <ul className="space-y-4">
            {data.historial.map((item) => (
              <li key={item.inicio} className="grid grid-cols-[4.5rem_minmax(0,1fr)_7rem] gap-3 items-center text-sm">
                <span className="text-muted">{formatDate(item.inicio, language, { day: 'numeric', month: 'short' })}</span>
                <span className="space-y-1">
                  <span className="block h-2.5 rounded-r bg-accent" style={{ width: `${(item.hechos / most) * 100}%` }}></span>
                  <span className="block h-2.5 rounded-r bg-[#3a4358]" style={{ width: `${(item.plan / most) * 100}%` }}></span>
                </span>
                <span className="text-right"><b className="text-ink">{formatNumber(item.hechos, language)}</b> / {formatNumber(item.plan, language)} km</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {next.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-4">{es ? 'Lo que viene' : 'Coming up'}</h2>
          <div className="space-y-6">{next.map((item) => weekTable(item, false))}</div>
        </section>
      )}

      <p className="text-sm text-muted">
        {es ? 'Actualizado el' : 'Updated on'} {new Date(data.at).toLocaleString(es ? 'es-ES' : 'en-GB', { dateStyle: 'long', timeStyle: 'short' })}
      </p>
    </div>
  );
}

export default TrainingPlan;
