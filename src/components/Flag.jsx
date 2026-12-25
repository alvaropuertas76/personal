import PropTypes from 'prop-types';

const FLAGS = {
  es: (
    <>
      <path fill="#c8102e" d="M0 0h24v24H0z" />
      <path fill="#ffc72c" d="M0 6.5h24v11H0z" />
    </>
  ),
  en: (
    <>
      <path fill="#1b2f6e" d="M0 0h24v24H0z" />
      <path stroke="#fff" strokeWidth="5" d="M0 0l24 24M24 0L0 24" />
      <path stroke="#c8102e" strokeWidth="2" d="M0 0l24 24M24 0L0 24" />
      <path stroke="#fff" strokeWidth="8" d="M12 0v24M0 12h24" />
      <path stroke="#c8102e" strokeWidth="4.6" d="M12 0v24M0 12h24" />
    </>
  ),
};

/** Bandera redonda, sin fondo, para que encaje en el tema oscuro. */
function Flag({ language, className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 rounded-full ring-1 ring-white/25 ${className}`}>
      {FLAGS[language]}
    </svg>
  );
}

Flag.propTypes = { language: PropTypes.oneOf(Object.keys(FLAGS)).isRequired, className: PropTypes.string };

export default Flag;
