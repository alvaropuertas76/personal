import PropTypes from 'prop-types';
import { Link } from '../components/Transitions';
import { SOCIAL_LINKS } from '../utils/constants';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { CERTIFICATIONS, EARLIER_JOBS, EDUCATION, JOBS, LANGUAGES, SKILLS, WRITING } from '../data/career';

const TEXT = {
  es: {
    headline: 'Core Engine IT Manager en Gekko · Arquitecto de soluciones',
    intro: [
      'Llevo más de 25 años en informática y, desde 2012, la mayor parte en puestos de arquitectura. He trabajado en turismo, seguros, banca, telecomunicaciones, energía y sector público.',
      'Mi trabajo siempre ha sido muy técnico, pero también he dirigido equipos de más de 20 personas. Me gusta tratar con todas las partes de un proyecto y entender cada punto de vista.',
    ],
    download: 'Descargar CV', projects: 'Proyectos propios', experience: 'Experiencia', earlier: 'Hasta 2014', skills: 'Conocimientos',
    certifications: 'Certificaciones y cursos', education: 'Formación', languages: 'Idiomas', writing: 'Publicaciones', now: 'actualidad',
  },
  en: {
    headline: 'Core Engine IT Manager at Gekko · Solution Architect',
    intro: [
      'I have spent more than 25 years in IT and, since 2012, most of them in architecture roles. I have worked in travel, insurance, banking, telecoms, energy and the public sector.',
      'My work has always been very technical, but I have also managed teams of more than 20 people. I enjoy dealing with everyone involved in a project and understanding each point of view.',
    ],
    download: 'Download CV', projects: 'My projects', experience: 'Experience', earlier: 'Up to 2014', skills: 'Skills',
    certifications: 'Certifications and courses', education: 'Education', languages: 'Languages', writing: 'Published work', now: 'present',
  },
};

const INFLUENCE = [
  ['strategicPacing', 'pacingDescription'], ['resilience', 'resilienceDescription'],
  ['preparation', 'preparationDescription'], ['continuousImprovement', 'improvementDescription'],
];

const month = (value, language) =>
  new Date(`${value}-15T12:00:00Z`).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });

const card = 'bg-surface rounded-lg shadow-soft p-6';
const button = 'inline-flex items-center px-4 py-2 rounded-lg border border-line text-ink hover:border-accent hover:text-accent-soft transition-colors';

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="px-3 py-1 bg-accent-tint text-accent-soft rounded-full text-sm">{item}</li>
      ))}
    </ul>
  );
}

Tags.propTypes = { items: PropTypes.arrayOf(PropTypes.string).isRequired };

function Job({ job, language, now }) {
  return (
    <li className={card}>
      <div className="flex items-start gap-4">
        <img src={job.logo} alt="" className="w-12 h-12 shrink-0 object-contain rounded bg-white" />
        <div className="min-w-0 flex-1 md:flex md:justify-between md:gap-6">
          <div>
            <h3 className="text-xl font-bold">{job.company}</h3>
            <p className="text-accent-soft">{job.role[language]}</p>
            <p className="text-sm text-muted">{job.sector[language]}</p>
          </div>
          <p className="text-sm text-muted mt-1 md:text-right md:whitespace-nowrap">
            {month(job.from, language)} – {job.to ? month(job.to, language) : now}
          </p>
        </div>
      </div>
      <p className="text-soft mt-4">{job.summary[language]}</p>
      {job.points && (
        <ul className="list-disc pl-5 mt-3 space-y-1 text-soft">
          {job.points[language].map((point) => <li key={point}>{point}</li>)}
        </ul>
      )}
      {job.projects && (
        <dl className="mt-4 grid gap-4 md:grid-cols-3">
          {job.projects.map((project) => (
            <div key={project.name} className="border-l-2 border-accent pl-4">
              <dt className="font-bold">{project.name}</dt>
              <dd className="text-sm text-soft mt-1">{project.text[language]}</dd>
            </div>
          ))}
        </dl>
      )}
      {job.tech && <div className="mt-4"><Tags items={job.tech} /></div>}
    </li>
  );
}

Job.propTypes = { job: PropTypes.object.isRequired, language: PropTypes.string.isRequired, now: PropTypes.string.isRequired };

function ProfessionalLife() {
  const { t, language: selected } = useLanguage();
  const language = selected === 'es' ? 'es' : 'en';
  const text = TEXT[language];
  const labels = t.professionalLife;

  return (
    <div className="bg-page min-h-screen">
      <div className="container mx-auto py-12 px-4 max-w-5xl space-y-12">
        <h1 className="text-3xl font-bold text-center">{labels.title}</h1>

        <section className={`${card} flex flex-col md:flex-row gap-8 items-center`}>
          <img
            src="./assets/images/perfil.jpg"
            alt="Álvaro Puertas Puñal"
            className="w-44 h-44 shrink-0 rounded-full object-cover border-4 border-accent"
          />
          <div>
            <h2 className="text-2xl font-bold">Álvaro Puertas Puñal</h2>
            <p className="text-lg text-accent-soft mb-4">{text.headline}</p>
            {text.intro.map((paragraph) => <p key={paragraph} className="text-soft mb-3">{paragraph}</p>)}
            <div className="flex flex-wrap gap-3 mt-5">
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={button}>
                <i className="fab fa-linkedin mr-2" aria-hidden="true"></i>LinkedIn
              </a>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className={button}>
                <i className="fab fa-github mr-2" aria-hidden="true"></i>GitHub
              </a>
              <a href="./assets/docs/Alvaro Puertas Resume.pdf" download className={button}>
                <i className="fas fa-file-pdf mr-2" aria-hidden="true"></i>{text.download}
              </a>
              <Link to="/projects" className={button}>{text.projects}</Link>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">{text.experience}</h2>
          <ol className="space-y-4">
            {JOBS.map((job) => <Job key={job.id} job={job} language={language} now={text.now} />)}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">{text.earlier}</h2>
          <ol className={`focus-list ${card} divide-y divide-line`}>
            {EARLIER_JOBS.map((job) => (
              <li key={job.company} className="py-4 first:pt-0 last:pb-0 md:flex md:justify-between md:gap-6">
                <div>
                  <h3 className="font-bold">{job.company}</h3>
                  <p className="text-soft">{job.role[language]}</p>
                  <p className="text-sm text-muted">{job.detail[language]}</p>
                </div>
                <p className="text-sm text-muted mt-1 md:whitespace-nowrap">{month(job.from, language)} – {month(job.to, language)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">{text.skills}</h2>
          <div className="focus-list grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((group) => (
              <div key={group.name.en} className={card}>
                <h3 className="font-bold mb-3">{group.name[language]}</h3>
                <Tags items={group.items.map((item) => item[language] ?? item)} />
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className={card}>
            <h2 className="text-xl font-bold mb-4">{text.certifications}</h2>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((item) => (
                <li key={item.name}>
                  <p className="text-soft">{item.name}</p>
                  <p className="text-sm text-muted">{item.by} · {month(item.date, language)}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <div className={card}>
              <h2 className="text-xl font-bold mb-4">{text.education}</h2>
              <ul className="space-y-3">
                {EDUCATION.map((item) => (
                  <li key={item.date}>
                    <p className="text-soft">{item.name[language]}</p>
                    <p className="text-sm text-muted">{item.by} · {item.date.slice(0, 4)}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className={card}>
              <h2 className="text-xl font-bold mb-4">{text.languages}</h2>
              <ul className="space-y-1 text-soft">
                {LANGUAGES.map((item) => <li key={item.name.en}>{item.name[language]}: {item.level[language]}</li>)}
              </ul>
            </div>
            <div className={card}>
              <h2 className="text-xl font-bold mb-4">{text.writing}</h2>
              <p className="text-soft">{WRITING[language]}</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">{labels.sportsInfluence}</h2>
          <p className="text-soft mb-6">{labels.sportsDescription}</p>
          <div className="grid gap-6 md:grid-cols-2">
            {INFLUENCE.map(([title, description]) => (
              <div key={title} className="border-l-4 border-accent pl-4">
                <h3 className="font-bold mb-2">{labels[title]}</h3>
                <p className="text-muted">{labels[description]}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProfessionalLife;
