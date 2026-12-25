import { useState } from 'react';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { useLiveData } from '../utils/liveData';
import { NEXT_GOAL } from '../utils/nextGoal';
import { formatDate, localEvent } from '../utils/races';

const EMAIL = 'alvaropuertas76@gmail.com';
const MAX_LENGTH = 600;

/**
 * Mensajes de ánimo para la próxima carrera. El formulario prepara un correo para
 * Álvaro; los que él aprueba se guardan en apoyo.json, en la rama "datos":
 * { "mensajes": [{ "carrera": "2027-04-04", "de": "Marta", "es": "...", "en": "..." }] }
 */
function SupportForm() {
  const { language } = useLanguage();
  const es = language === 'es';
  const { data } = useLiveData('apoyo.json');
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [opened, setOpened] = useState(false);

  if (!NEXT_GOAL) return null;

  const race = localEvent(NEXT_GOAL, language);
  const messages = data?.mensajes.filter((message) => message.carrera === NEXT_GOAL.start) ?? [];
  const field = 'w-full rounded-lg bg-page border border-line px-4 py-3 text-ink focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent';

  const send = (event) => {
    event.preventDefault();
    const subject = `${es ? 'Mensaje de apoyo' : 'Message of support'}: ${race.title}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${text.trim()}\n\n${name.trim()}`)}`;
    setOpened(true);
  };

  return (
    <section className="mb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-surface rounded-lg p-5 md:p-8">
        <div>
          <h2 className="text-2xl font-semibold text-ink">
            {es ? `Escríbeme para ${race.title}` : `Write to me for ${race.title}`}
          </h2>
          <p className="text-muted mt-1">{formatDate(race.start, language)}, {race.place}</p>
          <p className="mt-4">
            {es
              ? 'Leer unas líneas de casa al acabar una etapa ayuda más de lo que parece. Déjame aquí las tuyas y me las llevo a la carrera.'
              : 'Reading a few lines from home after a stage helps more than you would think. Leave yours here and I will take them to the race.'}
          </p>
          <p className="mt-4 text-sm text-muted">
            {es
              ? 'Leo todos los mensajes y publico aquí algunos, solo con el nombre de pila. Tu correo no se publica nunca. Si prefieres que el tuyo no salga, dímelo en el mensaje.'
              : 'I read every message and publish some of them here, with first names only. Your e-mail address is never published. If you would rather keep yours private, just say so in the message.'}
          </p>
        </div>
        <form onSubmit={send} className="space-y-4">
          <label className="block">
            <span className="block mb-1 font-medium text-ink">{es ? 'Tu nombre' : 'Your name'}</span>
            <input className={field} value={name} onChange={(event) => setName(event.target.value)} maxLength={40} autoComplete="given-name" required />
          </label>
          <label className="block">
            <span className="block mb-1 font-medium text-ink">{es ? 'Tu mensaje' : 'Your message'}</span>
            <textarea className={field} rows={5} value={text} onChange={(event) => setText(event.target.value)} maxLength={MAX_LENGTH} required />
            <span className="block text-right text-sm text-muted tabular-nums">{text.length} / {MAX_LENGTH}</span>
          </label>
          <button type="submit" className="w-full sm:w-auto px-6 py-3 bg-accent-strong hover:bg-accent text-white font-medium rounded-lg transition-colors">
            {es ? 'Preparar el correo' : 'Prepare the e-mail'}
          </button>
          <p className="text-sm text-muted" aria-live="polite">
            {opened
              ? es
                ? `Se ha abierto tu correo con el mensaje escrito: solo falta que lo envíes. Si no se ha abierto nada, escríbeme a ${EMAIL}.`
                : `Your e-mail app has opened with the message ready: you just need to send it. If nothing opened, write to me at ${EMAIL}.`
              : es
                ? 'Se abrirá tu correo con el mensaje ya escrito, listo para enviar.'
                : 'Your e-mail app will open with the message written and ready to send.'}
          </p>
        </form>
      </div>

      {messages.length > 0 && (
        <div className="mt-8 columns-1 md:columns-2 lg:columns-3 gap-5">
          {messages.map((message) => (
            <figure key={message.es} className="break-inside-avoid mb-5 bg-surface border border-line rounded-lg p-5">
              <blockquote className="text-soft [overflow-wrap:anywhere]">{message[language] ?? message.es}</blockquote>
              <figcaption className="mt-3 font-semibold text-ink">{message.de}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

export default SupportForm;
