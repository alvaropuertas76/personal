import { useEffect } from 'react';
import PropTypes from 'prop-types';

/** Carga Google Analytics. */
function GoogleAnalytics({ measurementId }) {
  useEffect(() => {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    // Google necesita el objeto arguments, no una lista
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId);

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  }, [measurementId]);

  return null;
}

GoogleAnalytics.propTypes = { measurementId: PropTypes.string.isRequired };

export default GoogleAnalytics;
