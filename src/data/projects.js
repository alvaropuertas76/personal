// Proyectos propios. Cada texto va en español (es) e inglés (en).
// Para añadir un proyecto, copia un bloque. "diagram" es opcional: columnas de cajas, de izquierda a derecha.
export const PROJECTS = [
  {
    id: 'web',
    name: { es: 'Esta web', en: 'This website' },
    when: { es: 'Desde 2025', en: 'Since 2025' },
    status: { es: 'En marcha y creciendo', en: 'Live and growing' },
    summary: {
      es: 'Mi perfil profesional y el deportivo en un mismo sitio, con mis datos de entrenamiento siempre al día.',
      en: 'My professional and sporting sides in one place, with training data that is always up to date.',
    },
    problem: {
      es: 'Quería dar más visibilidad a mi perfil, no solo al profesional sino también al deportivo, y enseñar mi trabajo técnico aplicado a lo que más me gusta. Más de 5.400 actividades desde 2008 estaban repartidas entre Garmin, hojas de cálculo y documentos.',
      en: 'I wanted to make both my professional and my sporting profile more visible, and to show my technical work applied to what I enjoy most. More than 5,400 activities since 2008 were spread across Garmin, spreadsheets and documents.',
    },
    decisionsTitle: { es: 'Decisiones', en: 'Decisions' },
    decisions: {
      es: [
        ['Sin servidores que mantener', 'La página lee ficheros de datos al abrirse, así que las cifras cambian cada noche sin volver a publicar la web.'],
        ['Mejor nada que un dato falso', 'Si faltan actividades o un número no es creíble, el proceso se detiene y se conservan los datos anteriores.'],
        ['Privacidad desde el diseño', 'Las claves están fuera del código, la zona privada se cifra al compilar y no se publican ni horas, ni pulsaciones, ni dónde voy a entrenar.'],
        ['Mapa propio', 'El mapamundi se dibuja con datos abiertos y coloca cada carrera con sus coordenadas, sin depender de un servicio de pago.'],
      ],
      en: [
        ['No servers to maintain', 'The page reads data files when it opens, so the figures change every night without publishing the site again.'],
        ['No data is better than wrong data', 'If activities are missing or a number is not credible, the process stops and the previous data stays.'],
        ['Privacy by design', 'Keys live outside the code, the private area is encrypted at build time, and times, heart rate and where I am going to train are never published.'],
        ['A map of its own', 'The world map is drawn from open data and places every race by its coordinates, with no paid service behind it.'],
      ],
    },
    diagram: [
      { title: { es: 'Fuentes', en: 'Sources' }, nodes: [
        { name: 'Garmin Connect', text: { es: 'Actividades y material', en: 'Activities and gear' } },
        { name: 'Google Sheets', text: { es: 'Plan de entrenamiento', en: 'Training plan' } },
      ] },
      { title: { es: 'Cada noche', en: 'Every night' }, nodes: [
        { name: { es: 'Proceso en Node.js', en: 'Node.js process' }, text: { es: 'Comprueba, limpia y resume los datos', en: 'Checks, cleans and summarizes the data' } },
      ] },
      { title: { es: 'Datos', en: 'Data' }, nodes: [
        { name: 'GitHub', text: { es: 'Ficheros JSON con todo su historial', en: 'JSON files with their full history' } },
      ] },
      { title: { es: 'Web', en: 'Website' }, nodes: [
        { name: 'React + Vite', text: { es: 'Publicada en GitHub Pages', en: 'Published on GitHub Pages' } },
      ] },
    ],
    next: {
      es: 'Añadir una base de datos y microservicios propios.',
      en: 'Adding a database and microservices of its own.',
    },
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'GitHub Pages', 'Leaflet', 'SVG', 'Web Crypto'],
    link: { url: 'https://github.com/alvaropuertas76/personal', text: { es: 'Ver el código', en: 'See the code' } },
  },
  {
    id: 'triathlon-insurance',
    name: { es: 'Seguro para triatletas', en: 'Insurance for triathletes' },
    when: { es: '2024 · 4 días', en: '2024 · 4 days' },
    status: { es: 'Prueba de concepto', en: 'Proof of concept' },
    summary: {
      es: 'Un seguro que cubre la bici, el casco y el neopreno en una carrera, y cuyo precio depende del tiempo que vaya a hacer.',
      en: 'Insurance that covers the bike, helmet and wetsuit in a race, priced according to the weather forecast.',
    },
    problem: {
      es: 'Era el caso práctico de un proceso de selección para arquitecto de soluciones en una compañía de seguros. Elegí un hueco que conozco como triatleta: muchos seguros cubren las lesiones, pero no un material que puede costar miles de euros. Lo desarrollé entero en cuatro días, de la idea a la presentación.',
      en: 'This was the case study in a hiring process for a solution architect role at an insurance company. I chose a gap I know as a triathlete: many policies cover injuries, but not equipment that can cost thousands of euros. I built all of it in four days, from the idea to the presentation.',
    },
    decisionsTitle: { es: 'Decisiones', en: 'Decisions' },
    decisions: {
      es: [
        ['Tres microservicios', 'Uno para los datos maestros, otro para calcular el presupuesto y otro para hablar con el exterior. Así cada parte cambia sin tocar las demás.'],
        ['Primero la API', 'Definí cada contrato con OpenAPI antes de programar, y el código parte de él.'],
        ['El riesgo, en el precio', 'Si la probabilidad de lluvia pasa del 50 %, asegurar la bici cuesta 1,5 veces más.'],
        ['MongoDB para el catálogo', 'Carreras, bicis, cascos y neoprenos tienen datos distintos, y encajan mejor en documentos que en tablas.'],
      ],
      en: [
        ['Three microservices', 'One for master data, one to work out the quote and one to talk to the outside world, so each part changes without touching the rest.'],
        ['API first', 'I defined each contract with OpenAPI before coding, and the code starts from it.'],
        ['Risk in the price', 'If the chance of rain goes above 50%, insuring the bike costs 1.5 times as much.'],
        ['MongoDB for the catalogue', 'Races, bikes, helmets and wetsuits have different data, which fits documents better than tables.'],
      ],
    },
    diagram: [
      { title: { es: 'Web', en: 'Website' }, nodes: [
        { name: 'Angular 18', text: { es: 'Eliges carrera y material', en: 'Choose a race and your gear' } },
      ] },
      { title: { es: 'Microservicios', en: 'Microservices' }, nodes: [
        { name: { es: 'Presupuesto', en: 'Quote' }, text: { es: 'Calcula el precio', en: 'Works out the price' } },
        { name: { es: 'Datos maestros', en: 'Master data' }, text: { es: 'Carreras y material', en: 'Races and gear' } },
        { name: { es: 'Integración', en: 'Integration' }, text: { es: 'Consulta el tiempo', en: 'Checks the weather' } },
      ] },
      { title: { es: 'Datos', en: 'Data' }, nodes: [
        { name: 'MongoDB', text: { es: 'En la nube, sobre AWS', en: 'In the cloud, on AWS' } },
        { name: { es: 'API meteorológica', en: 'Weather API' }, text: { es: 'Previsión de lluvia', en: 'Rain forecast' } },
      ] },
    ],
    result: {
      es: 'La unión entre deporte y seguros gustó mucho en la presentación.',
      en: 'The link between sport and insurance was very well received at the presentation.',
    },
    tech: ['Java', 'Spring Boot 3', 'Angular 18', 'MongoDB', 'AWS', 'OpenAPI', 'REST'],
  },
  {
    id: 'cats',
    name: { es: 'Un Techo para Gatos Callejeros', en: 'Un Techo para Gatos Callejeros' },
    when: { es: '2025', en: '2025' },
    status: { es: 'Versión beta, en revisión', en: 'Beta version, under review' },
    summary: {
      es: 'La aplicación de gestión de un refugio de gatos de Mallorca, hecha de forma altruista.',
      en: 'The management app for a cat shelter in Mallorca, built on a voluntary basis.',
    },
    problem: {
      es: 'El refugio, en el que colaboramos como voluntarios, llevaba el registro de sus gatos en una base de datos Access. La aplicación nació para sustituirla: el historial de cada gato en un solo sitio, desde el ordenador o el móvil.',
      en: 'The shelter, where we help as volunteers, kept its records in an Access database. The app was created to replace it: the history of every cat in one place, on a computer or a phone.',
    },
    decisionsTitle: { es: 'Qué permite', en: 'What it does' },
    decisions: {
      es: [
        ['Una ficha por gato', 'Salud, carácter, historia, fotos y si puede vivir con niños o en una casa tranquila.'],
        ['Seguimiento completo', 'Quién está adoptado, apadrinado o desaparecido, con búsqueda y filtros.'],
        ['Cada persona, lo suyo', 'Perfiles distintos para administración, voluntariado, adopciones y veterinaria.'],
        ['Tres idiomas', 'Español, inglés y alemán.'],
      ],
      en: [
        ['One record per cat', 'Health, character, history, photos, and whether it can live with children or needs a quiet home.'],
        ['Full tracking', 'Which cats are adopted, sponsored or missing, with search and filters.'],
        ['The right access for each person', 'Separate profiles for administration, volunteers, adoptions and vets.'],
        ['Three languages', 'Spanish, English and German.'],
      ],
    },
    next: {
      es: 'Repasar a fondo la aplicación antes de volver a ponerla en marcha.',
      en: 'Giving the app a thorough review before putting it back into service.',
    },
    tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
  },
];
