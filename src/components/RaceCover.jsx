import PropTypes from 'prop-types';

/** Foto de la carrera o, si todavía no hay, una portada con la distancia. */
function RaceCover({ race, distance, className = '' }) {
  if (race.image) {
    return <img src={race.image} alt="" className={`w-full h-full object-cover ${className}`} />;
  }
  return (
    <div
      className={`w-full h-full flex flex-col justify-end p-5 bg-gradient-to-br from-raised via-surface to-[#5c2a19] ${className}`}
      aria-hidden="true"
    >
      <span className="text-4xl font-extrabold text-white/90 leading-none">{distance}</span>
      <span className="text-sm text-soft mt-2">{race.country}</span>
    </div>
  );
}

RaceCover.propTypes = {
  race: PropTypes.shape({ image: PropTypes.string, country: PropTypes.string }).isRequired,
  distance: PropTypes.string,
  className: PropTypes.string,
};

export default RaceCover;
