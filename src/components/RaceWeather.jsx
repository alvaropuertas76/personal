import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { formatNumber } from '../utils/races';
import { describeSky, getWeather } from '../utils/weather';

const TEXT = {
  es: {
    actual: 'El tiempo que hizo', forecast: 'Previsión para ese día', typical: 'El tiempo normal en esas fechas',
    note: 'Media de los últimos cinco años. La previsión sale dos semanas antes.',
    loading: 'Consultando el tiempo…', error: 'Ahora mismo no se puede consultar el tiempo.',
    max: 'Máxima', min: 'Mínima', wind: 'Viento máximo', rain: 'Precipitación', chance: 'Prob. de lluvia', typicalChance: 'Días con lluvia', source: 'Datos',
  },
  en: {
    actual: 'What the weather was like', forecast: 'Forecast for that day', typical: 'Typical weather at that time of year',
    note: 'Average of the last five years. The forecast comes out two weeks before.',
    loading: 'Checking the weather…', error: 'The weather cannot be checked right now.',
    max: 'High', min: 'Low', wind: 'Max wind', rain: 'Precipitation', chance: 'Chance of rain', typicalChance: 'Rainy days', source: 'Data',
  },
};

/** El tiempo en el lugar y el día de una carrera. place: { lat, lng, name }. date: 'AAAA-MM-DD'. */
function RaceWeather({ place, date }) {
  const { language } = useLanguage();
  const text = TEXT[language];
  const [weather, setWeather] = useState(null);
  const [failed, setFailed] = useState(false);
  const { lat, lng } = place;

  useEffect(() => {
    let current = true;
    setWeather(null);
    setFailed(false);
    getWeather({ lat, lng }, date)
      .then((result) => { if (current) setWeather(result); })
      .catch((error) => {
        console.warn('Sin datos del tiempo:', error.message);
        if (current) setFailed(true);
      });
    return () => { current = false; };
  }, [lat, lng, date]);

  const degrees = (value) => `${formatNumber(Math.round(value) + 0, language)} °C`;
  const sky = weather?.kind !== 'typical' && weather && describeSky(weather.code, language);
  const facts = weather && [
    [text.max, degrees(weather.max)],
    [text.min, degrees(weather.min)],
    [text.wind, `${Math.round(weather.wind)} km/h`],
    weather.kind === 'actual'
      ? [text.rain, `${formatNumber(weather.rain, language, 1)} mm`]
      : [weather.kind === 'typical' ? text.typicalChance : text.chance, `${Math.round(weather.chance ?? 0)} %`],
  ];

  return (
    <div className="mt-4 border-t border-line pt-3" aria-live="polite">
      {!weather && <p className="text-sm text-muted">{failed ? text.error : text.loading}</p>}
      {weather && (
        <>
          <h5 className="font-medium">{text[weather.kind]}</h5>
          <p className="text-sm text-muted">
            {sky && <><i className={`fas ${sky.icon} mr-2 text-accent-soft`} aria-hidden="true" />{sky.text} · </>}
            {place.name}
          </p>
          <dl className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="text-lg font-bold text-ink tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-muted">
            {weather.kind === 'typical' && `${text.note} `}
            {text.source}: <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="underline">Open-Meteo</a>
          </p>
        </>
      )}
    </div>
  );
}

RaceWeather.propTypes = {
  place: PropTypes.shape({ lat: PropTypes.number.isRequired, lng: PropTypes.number.isRequired, name: PropTypes.string }).isRequired,
  date: PropTypes.string.isRequired,
};

export default RaceWeather;
