/**
 * Constants and configurations for the personal website
 */

// Navigation links structure for the main menu
export const NAV_LINKS = [
  { name: "Home", path: "/", key: "home" },
  { name: "Calendar", path: "/calendar", key: "calendar" },
  {
    name: "Races",
    key: "races",
    children: [
      { name: "Marathons", path: "/marathons", key: "marathons" },
      { name: "Ultramarathons", path: "/ultramarathons", key: "ultramarathons" },
      { name: "Staged Ultramarathons", path: "/staged-ultramarathons", key: "stagedUltramarathons" },
      { name: "Triathlons", path: "/triathlons", key: "triathlons" },
      { name: "Clubs", path: "/clubs", key: "clubs" },
      { name: "Majors and deserts", path: "/majors-and-deserts", key: "quests" },
      { name: "Records", path: "/records", key: "records" },
      { name: "World Map", path: "/race-map", key: "raceMap" },
      { name: "Gear", path: "/gear", key: "gear" },
      { name: "Atacama backpack", path: "/backpack", key: "backpack" }
    ]
  },
  { name: "Statistics", path: "/statistics", key: "statistics" },
  { name: "Next Challenges", path: "/next-challenges", key: "nextChallenges" },
  {
    name: "Professional Life",
    key: "professionalLife",
    children: [
      { name: "Career", path: "/professional", key: "career" },
      { name: "My Projects", path: "/projects", key: "projects" }
    ]
  },
  {
    name: "Press and Social",
    key: "media",
    children: [
      { name: "Press and radio", path: "/press", key: "press" },
      { name: "Social Media", path: "/social-media", key: "socialMedia" }
    ]
  },
  {
    name: "Other hobbies",
    key: "hobbies",
    children: [
      { name: "Astronomy", path: "/astronomy", key: "astronomy", icon: true },
      { name: "Motorcycling", path: "/motorcycling", key: "motorcycling", icon: true },
      { name: "Travel", path: "/travel", key: "travel", icon: true }
    ]
  },
  { name: "Mount to Coast", path: "/mount-to-coast", key: "mountToCoast" },
  { name: "Supporter Zone", path: "/supporter-zone", key: "supporterZone" }
];

// Social media and external profile links
export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/alvaropuertaspunal/",
  github: "https://github.com/alvaropuertas76",
  strava: "https://www.strava.com/athletes/35247033",
  garmin: "https://connect.garmin.com/modern/profile/alvaropuertas",
  facebook: "https://www.facebook.com/alvaropuertas76",
  instagram: "https://www.instagram.com/alvaropuertas76"
};

// Color de cada tipo de carrera en el calendario. Las categorías son las de races.json y schedule.json.
// Los nombres están en translations (calendar.categories) y el fondo del día, en styles/global.css.
export const RACE_COLORS = {
  ultra: "red-500",
  marathon: "yellow-400",
  triathlon: "blue-500",
  road: "green-500"
};

/** Tipo de carrera para el calendario: las que van por etapas también son ultras. */
export const raceKind = ({ category }) => (category === "staged" ? "ultra" : category);

// Placeholder image for when no image is available
export const PLACEHOLDER_IMAGE = "./assets/images/placeholder-race.jpg";

// Hero carousel images for the homepage
export const HERO_IMAGES = [
  {
    url: "./assets/images/mds2022.jpg",
    title: "Marathon des Sables",
    subtitle: { es: "250 km por el desierto del Sáhara", en: "250 km across the Sahara Desert" },
    link: "/race/mds-2022"
  },
  {
    url: "./assets/images/fire-ice-ultra.jpg",
    title: "Fire & Ice Ultra",
    subtitle: { es: "250 km por los volcanes de Islandia", en: "250 km through Iceland's volcanic landscape" },
    link: "/race/fire-ice-ultra-2018" 
  },
  {
    url: "./assets/images/frankfurt-ironman.jpeg",
    title: "Ironman Frankfurt",
    subtitle: { es: "Triatlón de larga distancia en Alemania", en: "Full-distance triathlon in Germany" },
    link: "/race/ironman-frankfurt-2018"
  }
];


// Professional experience highlights for the homepage
export const PROFESSIONAL_HIGHLIGHTS = [
  {
    title: { es: "Arquitectura de software", en: "Software Architecture" },
    description: {
      es: "En puestos de arquitectura desde 2012: turismo, seguros y servicios financieros.",
      en: "Architecture roles since 2012 in travel, insurance and financial services."
    },
    icon: "fas fa-drafting-compass"
  },
  {
    title: { es: "Infraestructura en la nube", en: "Cloud Infrastructure" },
    description: {
      es: "Microservicios en AWS y Azure con Kubernetes, Kafka y Spring Boot.",
      en: "Microservices on AWS and Azure with Kubernetes, Kafka and Spring Boot."
    },
    icon: "fas fa-cloud"
  },
  {
    title: { es: "Liderazgo técnico", en: "Technical Leadership" },
    description: {
      es: "Ahora, IT Manager del equipo Core Engine en Gekko, del grupo Accor.",
      en: "Currently IT Manager of the Core Engine team at Gekko, part of Accor."
    },
    icon: "fas fa-users-cog"
  }
];

// Race highlights for the homepage
export const RACE_HIGHLIGHTS = [
  {
    title: "Marathon des Sables",
    description: {
      es: "La legendaria carrera de 250 km en autosuficiencia por el desierto del Sáhara, terminada en 2022.",
      en: "The legendary 250 km self-supported race across the Sahara Desert, completed in 2022."
    },
    icon: "fas fa-sun"
  },
  {
    title: "Ironman Frankfurt",
    description: {
      es: "Distancia Ironman en 12:28:36: 3,8 km nadando, 180 km en bici y 42,2 km corriendo.",
      en: "Full Ironman distance in 12:28:36: 3.8 km swim, 180 km bike and 42.2 km run."
    },
    icon: "fas fa-swimmer"
  },
  {
    title: "Fire & Ice Ultra",
    description: {
      es: "250 km en 6 días entre volcanes y ríos glaciares de Islandia.",
      en: "250 km in 6 days across Iceland's volcanic terrain and glacial rivers."
    },
    icon: "fas fa-fire"
  }
];