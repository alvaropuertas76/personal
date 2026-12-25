import PropTypes from 'prop-types';

/**
 * Foto de la carrera o, si todavía no hay, una portada con la distancia.
 * En la cabecera de la ficha (`hero`) las fotos verticales se ven enteras a la derecha,
 * sobre la misma foto desenfocada, para que en pantallas anchas no se corte a la persona.
 */
function RaceCover({ race, distance, hero = false, className = '' }) {
  if (race.image) {
    const style = { objectPosition: `50% ${race.imagePosition ?? 50}%` };
    if (hero && race.imagePortrait) {
      return (
        <>
          <img src={race.image} alt="" style={style} className="md:hidden w-full h-full object-cover" />
          <div className="hidden md:block w-full h-full">
            <img src={race.image} alt="" style={style} className="w-full h-full object-cover blur-2xl scale-110 opacity-50" />
            <img src={race.image} alt="" className="absolute z-10 right-[6%] top-6 bottom-6 h-[calc(100%-3rem)] w-auto rounded-lg shadow-2xl" />
          </div>
        </>
      );
    }
    return <img src={race.image} alt="" loading={hero ? undefined : 'lazy'} style={style} className={`w-full h-full object-cover ${className}`} />;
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
  race: PropTypes.shape({
    image: PropTypes.string,
    imagePosition: PropTypes.number,
    imagePortrait: PropTypes.bool,
    country: PropTypes.string,
  }).isRequired,
  distance: PropTypes.string,
  hero: PropTypes.bool,
  className: PropTypes.string,
};

export default RaceCover;
