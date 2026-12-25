import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CODE, DISCOUNT, MODELS, PRICES_DATE, storeLink } from '../data/mountToCoast';
import { useLanguage } from '../translations/LanguageContext.jsx';
import { gearText, useGear } from '../utils/gear';
import { formatDate, formatNumber } from '../utils/races';

const IMAGES = './assets/images/mount-to-coast';

const TEXT = {
  es: {
    ad: 'Colaboración con la marca', title: 'Embajador de Mount to Coast',
    intro: 'Soy embajador de Mount to Coast, una marca de zapatillas pensadas para correr largas distancias. Con mi código tienes un 10 % de descuento en su tienda.',
    code: 'Código de descuento', copy: 'Copiar código', copied: 'Copiado', shop: 'Ir a la tienda con el descuento',
    mine: 'Las que uso yo: C1', km: 'km llevo con ellas', opinion: 'Mi opinión', gear: 'Ver todo mi material',
    trail: 'Para el monte y los caminos', buy: 'Comprar', withCode: 'con el código', before: 'Precio sin descuento:',
    note: (date) => `Precios de la tienda de España, consultados el ${date}. Los enlaces aplican el código al pagar; si no aparece, escríbelo en la casilla de descuento. No vale en la tienda de Estados Unidos.`,
  },
  en: {
    ad: 'Brand partnership', title: 'Mount to Coast ambassador',
    intro: 'I am an ambassador for Mount to Coast, a brand that makes shoes for running long distances. My code gives you 10% off in their shop.',
    code: 'Discount code', copy: 'Copy code', copied: 'Copied', shop: 'Shop with the discount',
    mine: 'The ones I wear: C1', km: 'km in them so far', opinion: 'My opinion', gear: 'See all my gear',
    trail: 'For mountains and paths', buy: 'Buy', withCode: 'with the code', before: 'Price before discount:',
    note: (date) => `Prices from the Spanish shop, checked on ${date}; they may differ in your country. The links apply the code at checkout; if it does not show, type it in the discount box. It is not valid in the US shop.`,
  },
};

function MountToCoast() {
  const { language } = useLanguage();
  const text = TEXT[language];
  const gear = useGear();
  const [copied, setCopied] = useState(false);
  const [c1, ...trail] = MODELS;

  const pairs = (gear?.items ?? []).filter((item) => item.marca === 'Mount to Coast' && item.nombre === 'C1');
  const km = pairs.reduce((sum, item) => sum + item.km, 0);
  const reviewed = pairs.find((item) => item.nota);
  const review = reviewed && gearText(reviewed, language);

  const euros = (amount) => new Intl.NumberFormat(language === 'es' ? 'es-ES' : 'en-GB', {
    style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      console.warn('No se ha podido copiar el código:', error.message);
    }
  };

  const price = (model) => (
    <p className="mt-4">
      <span className="sr-only">{text.before} </span>
      <s className="text-muted">{euros(model.price)}</s>{' '}
      <strong className="text-2xl text-ink">{euros(model.price * (1 - DISCOUNT))}</strong>{' '}
      <span className="text-sm text-muted">{text.withCode}</span>
    </p>
  );

  const buy = (model) => (
    <a
      href={storeLink(`/products/${model.id}`, language)}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className="inline-block mt-4 px-5 py-2.5 rounded-lg bg-accent-strong hover:bg-accent text-white font-semibold transition-colors"
    >
      {text.buy} {model.id.toUpperCase()}
    </a>
  );

  const photo = (model, className) => (
    <img src={`${IMAGES}/${model.id}.jpg`} alt={`Mount to Coast ${model.id.toUpperCase()}`} width="840" height="530" className={`w-full object-cover ${className}`} />
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <img src={`${IMAGES}/logo.png`} alt="Mount to Coast" width="420" height="128" className="w-56 h-auto mb-8" />
      <p className="text-sm text-muted">{text.ad}</p>
      <h1 className="text-3xl md:text-4xl font-bold mt-1 mb-3">{text.title}</h1>
      <p className="text-lg max-w-3xl">{text.intro}</p>

      <section className="mt-8 rounded-lg bg-surface p-6 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="text-base font-normal text-muted">{text.code}</h2>
          <p className="text-4xl md:text-5xl font-extrabold text-accent-soft select-all">{CODE}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={copy} className="px-5 py-2.5 rounded-lg border border-accent text-accent-soft font-semibold hover:bg-accent-tint">
            <span aria-live="polite">{copied ? text.copied : text.copy}</span>
          </button>
          <a
            href={storeLink('/collections/all', language)}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="px-5 py-2.5 rounded-lg bg-accent-strong hover:bg-accent text-white font-semibold transition-colors"
          >
            {text.shop}
          </a>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{text.mine}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-lg bg-surface overflow-hidden">
          {photo(c1, 'h-full')}
          <div className="p-6">
            <p className="text-sm text-accent-soft">{c1.surface[language]}</p>
            <p className="mt-1">{c1.text[language]}</p>
            {km > 0 && (
              <p className="mt-4"><strong className="text-3xl text-ink">{formatNumber(km, language)}</strong> {text.km}</p>
            )}
            {review?.nota && (
              <div className="mt-4 border-l-2 border-accent pl-3">
                <h3 className="text-sm font-semibold text-ink">{text.opinion}</h3>
                <p className="text-soft" lang={review.notaLang}>{review.nota}</p>
              </div>
            )}
            {price(c1)}
            <div className="flex flex-wrap items-baseline gap-x-6">
              {buy(c1)}
              <Link to="/gear" className="mt-4 text-accent-soft underline underline-offset-4 hover:text-ink">{text.gear}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{text.trail}</h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {trail.map((model) => (
            <li key={model.id} className="flex flex-col rounded-lg bg-surface overflow-hidden">
              {photo(model, '')}
              <div className="flex flex-col flex-1 items-start p-5">
                <h3 className="text-xl font-bold">{model.id.toUpperCase()}</h3>
                <p className="text-sm text-accent-soft">{model.surface[language]}</p>
                <p className="mt-2 flex-1">{model.text[language]}</p>
                {price(model)}
                {buy(model)}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-8 text-sm text-muted max-w-3xl">{text.note(formatDate(PRICES_DATE, language))}</p>
    </div>
  );
}

export default MountToCoast;
