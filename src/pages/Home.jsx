import { Link } from '../components/Transitions';
import ArchitectureCarousel from '../components/ArchitectureCarousel';
import CarouselHero from '../components/CarouselHero';
import LiveBanner from '../components/LiveBanner';
import OnThisDay from '../components/OnThisDay';
import SportSummary from '../components/SportSummary';
import { RACE_TOTALS } from '../utils/races';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { PROFESSIONAL_HIGHLIGHTS, RACE_HIGHLIGHTS } from '../utils/constants';

const TEXT = {
  es: {
    role: 'Arquitecto de software y deportista de resistencia',
    intro: 'Me apasionan la tecnología y los deportes de resistencia, y en los dos busco siempre ir un poco más allá. Con más de 25 años en el mundo del software y más de 50 maratones y ultras terminados, creo en la constancia, la planificación y la mejora continua.',
    professional: 'Vida profesional', challenges: 'Próximos retos',
    professionalTitle: 'En lo profesional', professionalLink: 'Conocer mi trayectoria',
    professionalIntro: 'Diseño y dirijo sistemas de turismo, seguros y servicios financieros: que integren muchos proveedores, aguanten la carga y no se paren.',
    sportTitle: 'En lo deportivo', sportIntro: 'Maratones, ultras y triatlones por medio mundo, de los desiertos al Ártico.',
    racesTitle: 'Carreras destacadas', racesLink: 'Ver mis ultramaratones por etapas',
    ctaTitle: 'Preparado para el siguiente reto',
    cta: 'Ya sea diseñando una arquitectura sólida o corriendo por un desierto, siempre estoy buscando el siguiente reto.',
    upcoming: 'Próximas carreras', calendar: 'Ver el calendario',
  },
  en: {
    role: 'Software Architect & Endurance Athlete',
    intro: 'I am passionate about technology and endurance sports, and in both I always try to go a little further. With more than 25 years in software and over 50 marathons and ultras completed, I believe in persistence, planning and continuous improvement.',
    professional: 'Professional life', challenges: 'Next challenges',
    professionalTitle: 'At work', professionalLink: 'Learn more about my career',
    professionalIntro: 'I design and lead systems for travel, insurance and financial services: systems that bring many suppliers together, handle the load and keep running.',
    sportTitle: 'In sport', sportIntro: 'Marathons, ultras and triathlons around the world, from the deserts to the Arctic.',
    racesTitle: 'Race highlights', racesLink: 'See my staged ultramarathons',
    ctaTitle: 'Ready for the next challenge',
    cta: 'Whether designing solid architecture or running across a desert, I am always looking for the next challenge.',
    upcoming: 'Upcoming races', calendar: 'View the calendar',
  },
};

function Home() {
  const { language } = useLanguage();
  const es = language === 'es';
  const text = TEXT[language] ?? TEXT.en;
  const pick = (value) => value[language] ?? value;
  return (
    <div>
      <LiveBanner />
      {/* Introduction */}
      <section className="py-16 bg-surface">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <img 
                src="./assets/images/firma-clara.png" 
                alt={es ? 'Firma de Álvaro Puertas Puñal' : 'Signature of Álvaro Puertas Puñal'} 
                className="w-64 h-auto"
              />
            </div>
            <div className="flex items-center justify-center mb-6">
              <span className="h-px bg-accent-strong w-12 mx-4"></span>
              <h1 className="text-xl text-accent-soft">{text.role}</h1>
              <span className="h-px bg-accent-strong w-12 mx-4"></span>
            </div>
            <p className="text-lg text-soft mb-8">
              {text.intro}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to="/professional"
                className="px-6 py-3 bg-accent-strong hover:bg-accent text-white rounded-lg transition-colors"
              >
                {text.professional}
              </Link>
              <Link 
                to="/next-challenges"
                className="px-6 py-3 border border-accent text-accent-soft hover:bg-accent-tint rounded-lg transition-colors"
              >
                {text.challenges}
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Lo profesional */}
      <section className="py-16 bg-page">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">{text.professionalTitle}</h2>
          <p className="text-lg text-muted text-center max-w-2xl mx-auto mb-8">{text.professionalIntro}</p>
          <ArchitectureCarousel />
          <div className="focus-list grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {PROFESSIONAL_HIGHLIGHTS.map((highlight, index) => (
              <div 
                key={index} 
                className="bg-surface rounded-lg shadow-soft p-6 transition-transform hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-4xl text-accent-soft mb-4">
                  <i className={highlight.icon}></i>
                </div>
                <h3 className="text-xl font-bold mb-3">{pick(highlight.title)}</h3>
                <p className="text-muted">{pick(highlight.description)}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link 
              to="/professional"
              className="inline-flex items-center text-accent-soft font-medium hover:text-ink"
            >
              {text.professionalLink}
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Lo deportivo */}
      <section className="pt-16 pb-10 bg-surface">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">{text.sportTitle}</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">{text.sportIntro}</p>
        </div>
      </section>
      <CarouselHero />

      {/* Cifras */}
      <section className="py-12 bg-page">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              [RACE_TOTALS.marathons, es ? 'Maratones' : 'Marathons'],
              [RACE_TOTALS.ultras, es ? 'Ultras terminadas' : 'Ultras finished'],
              [RACE_TOTALS.triathlons, es ? 'Triatlones y duatlones' : 'Triathlons and duathlons'],
              [RACE_TOTALS.countries, es ? 'Países' : 'Countries raced'],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="text-4xl font-bold text-accent-soft mb-2">{value}</div>
                <div className="text-soft">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <OnThisDay />

      {/* Athletic Highlights */}
      <section className="py-16 bg-surface">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">{text.racesTitle}</h2>
          <div className="focus-list grid grid-cols-1 md:grid-cols-3 gap-8">
            {RACE_HIGHLIGHTS.map((highlight, index) => (
              <div 
                key={index} 
                className="bg-page rounded-lg shadow-soft p-6 transition-transform hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-4xl text-accent-soft mb-4">
                  <i className={highlight.icon}></i>
                </div>
                <h3 className="text-xl font-bold mb-3">{pick(highlight.title)}</h3>
                <p className="text-muted">{pick(highlight.description)}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link 
              to="/staged-ultramarathons"
              className="inline-flex items-center text-accent-soft font-medium hover:text-ink"
            >
              {text.racesLink}
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Sport statistics (Garmin) */}
      <SportSummary />

      {/* CTA Section */}
      <section className="py-16 bg-accent-strong text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">{text.ctaTitle}</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {text.cta}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/next-challenges"
              className="px-6 py-3 bg-white text-accent-strong hover:bg-orange-50 rounded-lg transition-colors"
            >
              {text.upcoming}
            </Link>
            <Link 
              to="/calendar"
              className="px-6 py-3 border border-white text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {text.calendar}
            </Link>
          </div>
        </div>
      </section>
      
    </div>
  );
}

export default Home;