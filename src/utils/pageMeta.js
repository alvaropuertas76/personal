import { DREAM_RACES } from '../data/dreamRaces';
import { RACES, formatDate, formatNumber, isFinished, localRace } from './races';

// Título, descripción e imagen de cada página. Lo usan la web, para el título de
// la pestaña, y build-utils.js, para la vista previa al compartir un enlace.
const SITE = 'Álvaro Puertas Puñal';
const COVER = 'inicio';

const PAGES = {
  '/': {
    es: ['Arquitecto de software y deportista de resistencia', 'Más de 25 años en el mundo del software y más de 50 maratones y ultras terminados.'],
    en: ['Software architect and endurance athlete', 'More than 25 years in software and over 50 marathons and ultras completed.'],
  },
  '/calendar': { es: ['Calendario', 'Mis próximas carreras, mes a mes.'], en: ['Calendar', 'My upcoming races, month by month.'] },
  '/professional': { es: ['Vida profesional', 'Mi trayectoria como arquitecto de software.'], en: ['Professional life', 'My career as a software architect.'] },
  '/projects': { es: ['Proyectos', 'Aplicaciones y proyectos en los que trabajo.'], en: ['Projects', 'Applications and projects I work on.'] },
  '/marathons': { es: ['Maratones', 'Todos mis maratones, con tiempos, fotos y mapa.'], en: ['Marathons', 'All my marathons, with times, photos and map.'] },
  '/ultramarathons': { es: ['Ultramaratones', 'De los 45 km a las 24 horas corriendo, y también las que no acabé.'], en: ['Ultramarathons', 'From 45 km to running for 24 hours, including the ones I did not finish.'] },
  '/staged-ultramarathons': { es: ['Ultramaratones por etapas', 'Sáhara, Islandia, Camboya, Atacama: varios días corriendo con la casa a cuestas.'], en: ['Staged ultramarathons', 'Sahara, Iceland, Cambodia, Atacama: running for days with everything on my back.'] },
  '/triathlons': { es: ['Triatlones', 'Del sprint al Ironman.'], en: ['Triathlons', 'From sprint to Ironman.'] },
  '/clubs': { es: ['Mis clubes', 'Los clubes de atletismo y triatlón con los que he competido.'], en: ['My clubs', 'The running and triathlon clubs I have competed with.'] },
  '/gear': { es: ['Material', 'Las zapatillas, relojes y bicis con los que corro.'], en: ['Gear', 'The shoes, watches and bikes I race with.'] },
  '/records': { es: ['Récords y curiosidades', 'Mis mejores marcas, la carrera más fría, la más calurosa y mi evolución en maratón.'], en: ['Records and trivia', 'My best times, my coldest and hottest races and how my marathon times have changed.'] },
  '/majors-and-deserts': { es: ['Los seis Majors y los cuatro desiertos', 'Lo que llevo y lo que me falta de los dos grandes retos.'], en: ['The six Majors and the four deserts', 'What I have done and what is left of my two big quests.'] },
  '/backpack': { es: ['Mi mochila de Atacama', 'Todo lo que hay que cargar durante siete días en el desierto, pieza a pieza.'], en: ['My Atacama backpack', 'Everything you have to carry for seven days in the desert, piece by piece.'] },
  '/race-map': { es: ['Mapa de carreras', 'Todos los lugares del mundo donde he corrido.'], en: ['Race map', 'Everywhere in the world I have raced.'] },
  '/statistics': { es: ['Mi vida deportiva en datos', 'Todos mis entrenamientos, año a año.'], en: ['My life in sport, in data', 'All my training, year by year.'] },
  '/next-challenges': { es: ['Próximos retos', 'Hacia dónde voy y cómo me estoy preparando.'], en: ['Next challenges', 'Where I am heading and how I am preparing for it.'] },
  '/next-goal': { es: ['Camino a mi próximo gran reto', 'Cuenta atrás, kilómetros de cada semana y tiradas largas, al día.'], en: ['The road to my next big challenge', 'Countdown, weekly mileage and long runs, updated daily.'] },
  '/live': { es: ['Sígueme en directo', 'Por dónde voy y a qué hora debería pasar por cada punto el día de la carrera.'], en: ['Follow me live', 'Where I am and when I should reach each point on race day.'] },
  '/supporter-zone': { es: ['Zona de Soporte', 'Los mensajes de ánimo que me han ayudado a llegar a la meta.'], en: ['Supporter Zone', 'The messages of encouragement that helped me reach the finish line.'] },
  '/press': { es: ['Prensa y radio', 'Entrevistas, reportajes y artículos sobre mis carreras.'], en: ['Press and radio', 'Interviews, features and articles about my races.'] },
  '/astronomy': { es: ['Astronomía', 'Nebulosas, galaxias y cúmulos fotografiados con un telescopio Seestar S50.'], en: ['Astronomy', 'Nebulae, galaxies and clusters photographed with a Seestar S50 telescope.'] },
  '/motorcycling': { es: ['Motociclismo', 'Mis años compitiendo en moto.'], en: ['Motorcycling', 'My years racing motorcycles.'] },
  '/travel': { es: ['Viajes', 'Los países que hemos visitado y lo que vimos en ellos.'], en: ['Travel', 'The countries we have visited and what we saw there.'] },
  '/mount-to-coast': { es: ['Embajador de Mount to Coast', 'Un 10 % de descuento en sus zapatillas con mi código ALVARO10.'], en: ['Mount to Coast ambassador', '10% off their running shoes with my code ALVARO10.'] },
  '/social-media': { es: ['Redes sociales', 'Mis últimas publicaciones y dónde seguirme.'], en: ['Social media', 'My latest posts and where to follow me.'] },
};

const raceMeta = (id, language) => {
  const found = RACES.find((race) => race.id === id);
  if (!found) return null;
  const race = localRace(found, language);
  const es = language === 'es';
  const result = [
    race.distance && `${formatNumber(race.distance, language, 3)} km`,
    isFinished(race) ? race.time : es ? 'no terminada' : 'did not finish',
  ].filter(Boolean).join(' · ');
  const place = race.place === race.country ? race.place : `${race.place}, ${race.country}`;
  return {
    title: `${race.title} ${race.date.slice(0, 4)}`,
    description: `${result}. ${place}, ${formatDate(race.date, language)}.`,
    image: `race-${id}`,
  };
};

const dreamMeta = (id, language) => {
  const race = DREAM_RACES.find((item) => item.id === id);
  return race && { title: race.title, description: race.summary[language], image: `dream-${id}` };
};

/** Datos de la página que está en `path`, o null si no existe. */
export function pageMeta(path, language) {
  const [, section, id] = path.match(/^\/(race|dream-race)\/([^/]+)\/?$/) ?? [];
  if (section) return (section === 'race' ? raceMeta : dreamMeta)(id, language);
  const page = PAGES[path.match(/^\/(astronomy|travel)(?=\/.)/)?.[0] ?? path.replace(/(.)\/$/, '$1')]?.[language];
  return page ? { title: page[0], description: page[1], image: COVER } : null;
}

export const pageTitle = (path, language) => {
  const meta = pageMeta(path, language);
  return meta ? `${meta.title} | ${SITE}` : SITE;
};

export const SHARED_PATHS = [
  ...Object.keys(PAGES),
  ...RACES.map((race) => `/race/${race.id}`),
  ...DREAM_RACES.map((race) => `/dream-race/${race.id}`),
];
