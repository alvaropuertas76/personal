import { forwardRef } from 'react';
import PropTypes from 'prop-types';
import { Link as RouterLink, NavLink as RouterNavLink, useViewTransitionState } from 'react-router-dom';

/*
 * Transiciones entre páginas. Los estilos están en styles/effects.css.
 * Usa estos Link y NavLink en lugar de los de react-router-dom: funden una página con otra.
 * Los navegadores sin View Transitions cambian de página como siempre.
 */
export const Link = forwardRef(function Link(props, ref) {
  return <RouterLink ref={ref} viewTransition {...props} />;
});

export const NavLink = forwardRef(function NavLink(props, ref) {
  return <RouterNavLink ref={ref} viewTransition {...props} />;
});

/** Nombre del elemento que la tarjeta y la cabecera de la ficha comparten. Solo puede llevarlo uno por página. */
export const SHARED = { viewTransitionName: 'race-cover' };

/** Tarjeta entera que se convierte en la cabecera de la ficha, y al revés al volver. */
export function SharedLink({ to, style, ...props }) {
  const active = useViewTransitionState(to);
  return <Link to={to} style={active ? { ...style, ...SHARED } : style} {...props} />;
}

SharedLink.propTypes = { to: PropTypes.string.isRequired, style: PropTypes.object };

/** Solo una parte de la tarjeta (la foto) se convierte en la cabecera. */
export function SharedBox({ to, ...props }) {
  const active = useViewTransitionState(to);
  return <div style={active ? SHARED : undefined} {...props} />;
}

SharedBox.propTypes = { to: PropTypes.string.isRequired };
