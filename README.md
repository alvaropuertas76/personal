# React + Vite Template

A modern React template for web applications and games, featuring React 18, Vite, TailwindCSS, and Material UI.

## Project Structure

```
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles (Tailwind)
├── public/              # Static assets
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
└── eslint.config.js     # ESLint configuration
```

## Development Guidelines

- Modify `index.html` and `src/App.jsx` as needed
- Create new folders or files in `src/` directory as needed
- Style components using TailwindCSS utility classes
- Avoid modifying `src/main.jsx` and `src/index.css`
- Only modify `vite.config.js` if absolutely necessary

## Available Scripts
- `pnpm install` - Install dependencies
- `pnpm run dev` - Start development server
- `pnpm run lint` - Lint source files

## Tech Stack

- React
- Vite
- TailwindCSS
- ESLint
- Javascript

## Claves y zona privada

Ninguna clave se guarda en el repositorio. Se leen al compilar:

- **En tu ordenador:** copia `.env.example` como `.env.local` y rellénalo.
- **En GitHub:** Settings > Secrets and variables > Actions, con estos nombres:
  `PRIVATE_PASSWORD`, `GOOGLE_CALENDAR_API_KEY`, `GOOGLE_CALENDAR_ID`,
  `GOOGLE_MAPS_API_KEY` y `OPENWEATHERMAP_API_KEY`.

Los datos de la zona privada se cifran con `PRIVATE_PASSWORD` (`scripts/vite-plugins.js`)
y se descifran en el navegador al escribir la contraseña (`src/utils/privateArea.js`).
Para cambiar la contraseña, cambia la variable y vuelve a publicar.

La clave de Google Maps sí llega al navegador, porque el mapa la necesita. Debe estar
restringida en Google Cloud a `https://alvaropuertas76.github.io/*` y a Maps JavaScript API.

## Estadísticas deportivas

La página `/statistics` y el resumen de la portada salen de `public/mi-vida-deportiva.html`.
Para actualizarlos, descarga una versión nueva desde el dashboard, sustituye el archivo y publica.

## Colores

La paleta está en `tailwind.config.js` (`page`, `surface`, `raised`, `line`, `ink`, `soft`, `muted`, `accent`).
