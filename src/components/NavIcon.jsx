import PropTypes from 'prop-types';

/** Iconos del menú: trazos de 24 × 24, uno por cada clave de NAV_LINKS. */
const PATHS = {
  home: 'M3 11.500 12 4l9 7.500M5.500 9.500V20h13V9.500M10 20v-5.500h4V20',
  calendar: 'M4 5.500h16V20H4zM4 10h16M8.500 3.500v4M15.500 3.500v4',
  races: 'M12 21a5.500 5.500 0 1 0 0-11 5.500 5.500 0 0 0 0 11M8.800 11 5 3.500h4.500L12 8.500l2.500-5H19L15.200 11',
  statistics: 'M3.500 20.500h17M6.500 17v-5M12 17V5M17.500 17V9',
  nextChallenges: 'M3 20l6-9.500 3.500 5 2-2.500L21 20zM9 10.500V3.500l5 2-5 2',
  professionalLife: 'M3.500 8h17v11.500h-17zM8.500 8V5h7v3M3.500 13h17M12 12v2.500',
  media: 'M12 3.500a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3',
  hobbies: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M15.800 8.200l-2.200 5.400-5.400 2.200 2.200-5.400z',
  astronomy: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10M7.300 13.800C4.300 16 2.600 18 3.200 18.900c.9 1.300 6-.9 11.400-4.800s8.900-8.200 8-9.500c-.6-.9-3-.2-6.100 1.500',
  motorcycling: 'M5.300 19.300a3.300 3.300 0 1 0 0-6.600 3.300 3.300 0 0 0 0 6.600M18.700 19.300a3.300 3.300 0 1 0 0-6.600 3.300 3.300 0 0 0 0 6.600M3 9.500h4.500l2.500 1.500h5.500M5.300 16h6.200l4-5M18.700 16l-4-9.500h-2.500',
  travel: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M3 12h18M12 3c2.600 2.600 3.800 5.600 3.800 9s-1.200 6.400-3.800 9c-2.600-2.600-3.800-5.600-3.800-9S9.400 5.600 12 3',
  mountToCoast: 'M3 18.500v-8c1.800 1.500 4 1.200 5.200-1L15 14c1.500 1 6 .8 6 4.500zM3 15.800h17.500M10.500 11.200l-1.200 1.500M13 12.800l-1.200 1.500',
  supporterZone: 'M12 20.500S3.500 15.500 3.500 9.300A4.400 4.400 0 0 1 12 7.500a4.400 4.400 0 0 1 8.500 1.800c0 6.200-8.500 11.200-8.500 11.200',
  private: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
};

function NavIcon({ name, className = 'w-6 h-6', ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`} {...props}>
      <path d={PATHS[name]} />
    </svg>
  );
}

NavIcon.propTypes = { name: PropTypes.string.isRequired, className: PropTypes.string };

export default NavIcon;
