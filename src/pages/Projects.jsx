import { Fragment } from 'react';
import PropTypes from 'prop-types';
import { PROJECTS } from '../data/projects';
import { useLanguage } from '../translations/LanguageContext.jsx';

const TEXT = {
  es: {
    title: 'Proyectos propios',
    intro: 'Lo que construyo por mi cuenta: tecnología aplicada al deporte y a causas que me importan.',
    problem: 'Por qué', how: 'Cómo funciona', result: 'Resultado', next: 'Lo siguiente', tech: 'Tecnología',
  },
  en: {
    title: 'My own projects',
    intro: 'What I build on my own: technology applied to sport and to causes I care about.',
    problem: 'Why', how: 'How it works', result: 'Result', next: 'What comes next', tech: 'Technology',
  },
};

function Diagram({ columns, pick }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-stretch gap-2">
      {columns.map((column, index) => (
        <Fragment key={column.title.en}>
          {index > 0 && (
            <span aria-hidden="true" className="self-center text-accent text-2xl leading-none rotate-90 lg:rotate-0">→</span>
          )}
          <div className="flex-1 min-w-0 rounded-lg border border-line bg-page p-3 flex flex-col">
            <p className="text-sm text-muted text-center mb-2">{pick(column.title)}</p>
            <ul className="flex-1 flex flex-col justify-center gap-2">
              {column.nodes.map((node) => (
                <li key={pick(node.name)} className="rounded-md bg-raised border-l-4 border-accent px-3 py-2">
                  <span className="block font-semibold text-ink">{pick(node.name)}</span>
                  <span className="block text-sm text-soft">{pick(node.text)}</span>
                </li>
              ))}
            </ul>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

Diagram.propTypes = { columns: PropTypes.array.isRequired, pick: PropTypes.func.isRequired };

function Projects() {
  const { language: selected } = useLanguage();
  const language = selected === 'es' ? 'es' : 'en';
  const text = TEXT[language];
  const pick = (value) => value?.[language] ?? value;

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <header className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl md:text-4xl font-bold">{text.title}</h1>
        <p className="text-muted mt-3">{text.intro}</p>
      </header>

      <div className="space-y-12">
        {PROJECTS.map((project) => (
          <article key={project.id} id={project.id} className="bg-surface rounded-lg shadow-soft p-6 md:p-8 space-y-8">
            <header>
              <p className="text-sm text-accent-soft">{pick(project.when)} · {pick(project.status)}</p>
              <h2 className="text-2xl md:text-3xl font-bold mt-1">{pick(project.name)}</h2>
              <p className="text-lg text-soft mt-3">{pick(project.summary)}</p>
            </header>

            <section>
              <h3 className="text-xl font-bold mb-2">{text.problem}</h3>
              <p className="text-soft">{pick(project.problem)}</p>
            </section>

            {project.diagram && (
              <section>
                <h3 className="text-xl font-bold mb-4">{text.how}</h3>
                <Diagram columns={project.diagram} pick={pick} />
              </section>
            )}

            <section>
              <h3 className="text-xl font-bold mb-4">{pick(project.decisionsTitle)}</h3>
              <dl className="grid gap-x-8 gap-y-5 md:grid-cols-2">
                {pick(project.decisions).map(([title, detail]) => (
                  <div key={title}>
                    <dt className="font-semibold text-ink">{title}</dt>
                    <dd className="text-soft mt-1">{detail}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {[['result', project.result], ['next', project.next]].filter(([, value]) => value).map(([name, value]) => (
              <p key={name} className="bg-accent-tint rounded-lg p-4 text-ink">
                <strong>{text[name]}:</strong> {pick(value)}
              </p>
            ))}

            <footer className="flex flex-wrap items-center justify-between gap-4">
              <ul className="flex flex-wrap gap-2" aria-label={text.tech}>
                {project.tech.map((item) => (
                  <li key={item} className="px-3 py-1 bg-accent-tint text-accent-soft rounded-full text-sm">{item}</li>
                ))}
              </ul>
              {project.link && (
                <a href={project.link.url} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg border border-line text-ink hover:border-accent hover:text-accent-soft transition-colors">
                  {pick(project.link.text)}
                </a>
              )}
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
