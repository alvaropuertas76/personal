import { Link } from '../components/Transitions';
import SupportForm from '../components/SupportForm';
import { SUPPORT_DAYS, SUPPORT_RACE } from '../data/supportMessages';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { formatDate } from '../utils/races';

function SupporterZone() {
  const { language } = useLanguage();
  const es = language === 'es';

  return (
    <div className="bg-page min-h-screen">
      <header className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${SUPPORT_RACE.image})` }}
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {es ? 'Zona de Soporte' : 'Supporter Zone'}
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-white">
            {es
              ? 'Escríbeme para la próxima, o lee lo que me escribieron en el Marathon des Sables 2022: al acabar cada etapa nos daban en papel los mensajes de casa, y estos son los míos.'
              : 'Write to me for the next one, or read what people sent me at the 2022 Marathon des Sables: after each stage we were handed a printout of the messages from home, and these are mine.'}
          </p>
          <Link
            to={`/race/${SUPPORT_RACE.raceId}`}
            className="inline-block mt-6 text-white underline underline-offset-4 hover:text-accent-soft"
          >
            {es ? 'Ver la carrera' : 'See the race'}
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <SupportForm />
        {SUPPORT_DAYS.map((day) => (
          <section key={day.date} className="mb-14">
            <h2 className="text-2xl font-semibold text-ink">{day[language]}</h2>
            <p className="text-muted mb-6">{formatDate(day.date, language)}</p>
            <div className="columns-1 md:columns-2 lg:columns-3 gap-5">
              {day.messages.map((message) => (
                <figure
                  key={message.es}
                  className="break-inside-avoid mb-5 bg-surface border border-line rounded-lg p-5"
                >
                  <blockquote className="text-soft [overflow-wrap:anywhere]">{message[language]}</blockquote>
                  <figcaption className="mt-3 font-semibold text-ink">
                    {message.from[language] ?? message.from}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
        <p className="text-center text-muted">
          {es
            ? 'Gracias a todos los que me escribisteis.'
            : 'Thank you to everyone who wrote to me. The messages are translated; most were written in Spanish.'}
        </p>
      </div>
    </div>
  );
}

export default SupporterZone;
