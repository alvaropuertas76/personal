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
- `npm install` - Install dependencies
- `npm run dev` - Start development server
- `npm run lint` - Lint source files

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
  `PRIVATE_PASSWORD`, `GOOGLE_CALENDAR_API_KEY` y `GOOGLE_CALENDAR_ID`.

Los datos de la zona privada se cifran con `PRIVATE_PASSWORD` (`scripts/vite-plugins.js`)
y se descifran en el navegador al escribir la contraseña (`src/utils/privateArea.js`).
Para cambiar la contraseña, cambia la variable y vuelve a publicar.

Los mapas usan OpenStreetMap y el tiempo, Open-Meteo. Ninguno necesita clave.

## Datos deportivos diarios

La rama `datos` guarda `actividades.json`, `resumen.json` y `entrenamiento.json`. La web los lee al
abrirse, así que **no hace falta volver a publicarla** para que cambien las cifras. Los actualiza cada
día una tarea programada de Claude con los datos de Garmin y de la hoja "Plan de Entrenamiento
Ultrafondo". El programa es `scripts/actualizar-datos.js` (la tarea usa la copia de la rama `datos`).

Si esos datos no se pueden leer, la web usa los que había en `public/mi-vida-deportiva.html` al publicarla.

## Carreras y próximos retos

- Carreras hechas: `src/data/races.json`. Para poner una foto, súbela a `public/assets/images` y añade
  `"image": "./assets/images/archivo.jpg"` (y `"photos": [{"url": "...", "caption": "..."}]` para la galería).
- Próximas carreras: `src/data/schedule.json`. `category` decide el color en el calendario: `staged` o `ultra` (rojo),
  `marathon` (amarillo), `triathlon` (azul) y `road` (verde, carreras de atletismo más cortas).
- Instagram: `instagram.json` y `instagram/` de la rama `datos`, que la tarea diaria actualiza desde Metricool. `src/data/instagram.json` es la copia de respaldo.
- Carreras soñadas: `src/data/dreamRaces.js`, con fotos libres de Wikimedia Commons (hay que citar autor y licencia).

## Proyectos propios

Los textos de `/projects`, en español e inglés, están en `src/data/projects.js`.

## Clubes

`/clubs` sale de `src/data/clubs.js`. Los logos van en `public/assets/images/clubs`. De cada club se pueden añadir
años, texto, carreras (por su id de `races.json`) y fotos.

## Material

`/gear` muestra el material de Garmin y en qué carreras se usó. Los datos son `material.json`, en la rama
`datos`: se actualiza a diario con `scripts/actualizar-material.js`. Las notas que se escriban en Garmin
Connect sobre un artículo salen en la web. `src/data/material.json` es una copia por si no se puede leer.

## Mapa del mundo

`/race-map` pinta en rojo los países de `src/data/races.json` y sitúa cada carrera con sus coordenadas: al
añadir una carrera, el mapa se actualiza solo. Los países visitados sin competir salen en naranja y se añaden en
`src/data/visitedCountries.json`. El dibujo (`public/data/mapa-mundi.json`) sale de Natural Earth, de dominio público.

## Idiomas

La web está en español e inglés. La primera visita usa el idioma del navegador; después, el que se elija en el menú.

- Textos generales: `src/translations/es.js` y `en.js`, o el objeto `TEXT` de cada página.
- Carreras: `races.json` está en español; `src/data/races.en.json` tiene los títulos, lugares y notas en inglés.
  Al añadir una carrera con texto en español, añade ahí su traducción.
- Estadísticas (`public/mi-vida-deportiva.html`): cada texto es `tx('español','inglés')`.
- Plan de entrenamiento y notas del material: `traducciones.json`, en la rama `datos`. Lo amplía la tarea diaria
  y lo aplica `scripts/traducir.js`.

## Colores

La paleta está en `tailwind.config.js` (`page`, `surface`, `raised`, `line`, `ink`, `soft`, `muted`, `accent`).
