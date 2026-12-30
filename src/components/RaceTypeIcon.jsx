import PropTypes from 'prop-types';

const TYPE_COLORS = { marathon: '#ffffff', ultra: '#ffc83d', triathlon: '#6cd0ff' };

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' };

const GLYPHS = {
  // Corredor
  marathon: (
    <>
      <circle cx="15" cy="4.2" r="2.3" fill="currentColor" />
      <path {...line} d="M7 10.5l3.5-2.6 4 1.2-2.6 5.2 3.6 2.6-1 4.6M12 14.5l-2 3.6H5.5M14.5 9.2l1.8 2.6h3" />
    </>
  ),
  // Montaña
  ultra: <path fill="currentColor" d="M1.5 20L9 6.5l4 7 2.2-3.5L22.5 20z" />,
  // Nadador y olas
  triathlon: (
    <>
      <circle cx="17.5" cy="8" r="2.4" fill="currentColor" />
      <path {...line} d="M5 13l6.5-6.5 4.5 5.8M2.5 16.5c1.6 0 1.6-1.4 3.2-1.4s1.6 1.4 3.2 1.4 1.6-1.4 3.1-1.4 1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4 1.6 1.4 3.1 1.4M2.5 21c1.6 0 1.6-1.4 3.2-1.4S7.3 21 8.9 21s1.6-1.4 3.1-1.4 1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4S19.9 21 21.5 21" />
    </>
  ),
};

function RaceTypeIcon({ type, size = 20 }) {
  return (
    <span
      className="race-icon inline-flex shrink-0 items-center justify-center rounded-full text-black"
      style={{ width: size, height: size, backgroundColor: TYPE_COLORS[type] }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.74} height={size * 0.74} aria-hidden="true">{GLYPHS[type]}</svg>
    </span>
  );
}

RaceTypeIcon.propTypes = { type: PropTypes.oneOf(Object.keys(GLYPHS)).isRequired, size: PropTypes.number };

export default RaceTypeIcon;
