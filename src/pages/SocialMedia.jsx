import { useState } from 'react';
import saved from '../data/instagram.json';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { SOCIAL_LINKS } from '../utils/constants';
import { liveUrl, useLiveData } from '../utils/liveData';
import { formatDate } from '../utils/races';

const TYPES = {
  reel: { es: 'Reel', en: 'Reel', icon: 'fas fa-play' },
  video: { es: 'Vídeo', en: 'Video', icon: 'fas fa-play' },
  carrusel: { es: 'Varias fotos', en: 'Several photos', icon: 'far fa-images' },
  foto: { es: 'Foto', en: 'Photo', icon: 'far fa-image' },
};

const NETWORKS = [
  { name: 'Strava', url: SOCIAL_LINKS.strava, icon: 'fab fa-strava', es: 'Mis entrenamientos, uno a uno.', en: 'My training sessions, one by one.' },
  { name: 'Garmin Connect', url: SOCIAL_LINKS.garmin, icon: 'fas fa-stopwatch', es: 'Mi perfil con los datos del reloj.', en: 'My profile with the data from my watch.' },
  { name: 'LinkedIn', url: SOCIAL_LINKS.linkedin, icon: 'fab fa-linkedin', es: 'Mi trayectoria como arquitecto de software.', en: 'My career as a software architect.' },
  { name: 'GitHub', url: SOCIAL_LINKS.github, icon: 'fab fa-github', es: 'El código de esta web y otros proyectos.', en: 'The code of this website and other projects.' },
  { name: 'Facebook', url: SOCIAL_LINKS.facebook, icon: 'fab fa-facebook', es: 'Para seguirme también por allí.', en: 'To follow me there too.' },
];

// El primer párrafo es el titular. Los hashtags y las menciones del final sobran aquí.
const captionOf = (post) => {
  const lines = post.texto
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.split(/\s+/).every((word) => /^[#@]/.test(word)));
  return { title: lines[0] ?? 'Instagram', rest: lines.slice(1).join('\n') };
};

function Cover({ post, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (!post.imagen || failed) {
    return (
      <span className={`flex items-center justify-center bg-gradient-to-br from-accent-strong to-deep text-white ${className}`}>
        <i className="fab fa-instagram text-5xl" aria-hidden="true"></i>
      </span>
    );
  }
  // La imagen se ve entera, sea vertical o cuadrada, sobre una copia suya desenfocada
  const src = liveUrl(`instagram/${post.id}.jpg`);
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <img src={src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-60" />
      <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} className="relative w-full h-full object-contain" />
    </span>
  );
}

function Badge({ type, language }) {
  const { icon, [language]: label } = TYPES[type] ?? TYPES.foto;
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-black/75 px-3 py-1 text-sm font-medium text-white">
      <i className={icon} aria-hidden="true"></i>
      {label}
    </span>
  );
}

function SocialMedia() {
  const { language } = useLanguage();
  const es = language === 'es';
  const { posts } = useLiveData('instagram.json', saved).data;
  const [latest, ...others] = posts;
  const caption = captionOf(latest);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{es ? 'Redes sociales' : 'Social media'}</h1>
      <p className="text-lg text-muted mb-10">
        {es ? 'Lo último que he publicado y dónde más encontrarme.' : 'My latest posts, and where else to find me.'}
      </p>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold">Instagram</h2>
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent-strong hover:bg-accent px-5 py-3 font-medium text-white transition-colors"
          >
            <i className="fab fa-instagram" aria-hidden="true"></i>
            {es ? 'Seguir a @alvaropuertas76' : 'Follow @alvaropuertas76'}
          </a>
        </div>

        <a
          href={latest.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group grid md:grid-cols-2 bg-surface border border-line hover:border-accent rounded-lg overflow-hidden transition-colors"
        >
          <span className="relative block aspect-[4/5] overflow-hidden">
            <Cover post={latest} className="w-full h-full transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute top-4 left-4"><Badge type={latest.tipo} language={language} /></span>
          </span>
          <span className="flex flex-col justify-center p-6 md:p-10">
            <span className="text-accent-soft font-medium">
              {es ? 'Lo último' : 'Latest'} · {formatDate(latest.fecha, language)}
            </span>
            <span className="text-2xl md:text-3xl font-bold text-ink mt-3">{caption.title}</span>
            <span className="text-soft mt-4 whitespace-pre-line line-clamp-[9]">{caption.rest}</span>
            <span className="mt-6 font-medium text-accent-soft underline underline-offset-4">
              {es ? 'Ver en Instagram' : 'View on Instagram'}
            </span>
          </span>
        </a>

        <ul className="focus-list grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {others.slice(0, 8).map((post) => (
            <li key={post.id}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full bg-surface border border-line hover:border-accent rounded-lg overflow-hidden transition-colors"
              >
                <span className="relative block aspect-[4/5] overflow-hidden">
                  <Cover post={post} className="w-full h-full transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute top-3 left-3"><Badge type={post.tipo} language={language} /></span>
                </span>
                <span className="block p-4">
                  <span className="block text-sm text-muted">{formatDate(post.fecha, language)}</span>
                  <span className="block font-medium text-ink mt-1 line-clamp-3">{captionOf(post).title}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-6">{es ? 'También estoy en' : 'You can also find me on'}</h2>
        <ul className="focus-list grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {NETWORKS.map((network) => (
            <li key={network.name}>
              <a
                href={network.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 h-full bg-surface border border-line hover:border-accent rounded-lg p-5 transition-colors"
              >
                <i className={`${network.icon} text-3xl w-10 shrink-0 text-center text-accent-soft`} aria-hidden="true"></i>
                <span>
                  <span className="block text-lg font-bold text-ink">{network.name}</span>
                  <span className="block text-soft">{network[language]}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default SocialMedia;
