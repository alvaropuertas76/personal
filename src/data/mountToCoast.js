// Colaboración con Mount to Coast. El código vale en la tienda europea, no en la de Estados Unidos.
// Precios de la tienda de España, en euros. Al cambiarlos, actualiza también PRICES_DATE.
export const CODE = 'ALVARO10';
export const DISCOUNT = 0.1;
export const PRICES_DATE = '2026-12-25';

const STORE = 'https://global.mounttocoast.com';

/** Abre una página de la tienda con el código ya aplicado. */
export const storeLink = (path, language) => {
  const region = language === 'es' ? '/es-es' : '';
  return `${STORE}${region}/discount/${CODE}?redirect=${encodeURIComponent(region + path)}`;
};

// Opinión de Álvaro sobre las C1 (25 de diciembre de 2026). La nota de cuando las estrenó está en Material.
export const REVIEW = {
  es: 'Las C1 son espectaculares, extremadamente cómodas para meterles kilómetros sin preocuparte por la comodidad o los dolores en los pies. Sin duda, un gran descubrimiento, y me parece a mí que gastaré muchos más pares de este y otros modelos.',
  en: 'The C1s are spectacular: extremely comfortable for piling on the kilometres without worrying about comfort or sore feet. Without a doubt a great discovery, and I have a feeling I will wear out many more pairs of these and other models.',
};

export const MODELS = [
  {
    id: 'c1',
    price: 190,
    surface: { es: 'Asfalto', en: 'Road' },
    text: {
      es: 'Mucha amortiguación y una base ancha y estable, para acumular kilómetros y para ultras de asfalto. Pesan 267 g y tienen 6 mm de drop.',
      en: 'Plenty of cushioning on a wide, stable base, for high mileage and road ultras. They weigh 267 g and have a 6 mm drop.',
    },
  },
  {
    id: 't1',
    price: 190,
    surface: { es: 'Trail', en: 'Trail' },
    text: { es: 'La ligera y ágil de la marca para montaña y terreno técnico.', en: "The brand's light, nimble shoe for mountains and technical ground." },
  },
  {
    id: 'm1',
    price: 195,
    surface: { es: 'Trail', en: 'Trail' },
    text: { es: 'Para todo tipo de montaña. Es la que más energía devuelve de la marca.', en: 'For any kind of mountain. It has the highest energy return in the range.' },
  },
  {
    id: 'h1',
    price: 170,
    surface: { es: 'Asfalto y caminos', en: 'Road to trail' },
    text: { es: 'Para salir de casa por asfalto y seguir por pistas y caminos.', en: 'For leaving home on tarmac and carrying on along tracks and paths.' },
  },
];
