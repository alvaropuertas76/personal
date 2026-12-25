import initial from '../data/material.json';
import { useLiveData } from './liveData';
import { RACES } from './races';

/** Material de Garmin: se actualiza a diario; si no se puede leer, vale la copia de la web. */
export const useGear = () => useLiveData('material.json', initial).data;

// Los nombres propios no se traducen; sí los colores y las palabras corrientes
const WORDS = {
  Amarillas: 'Yellow', Negras: 'Black', Moradas: 'Purple', Verdes: 'Green', Blancas: 'White', Grises: 'Grey', Rojas: 'Red', Azules: 'Blue',
};
const NAMES = {
  'Gafas de natación': 'Swimming goggles', 'Neopreno Agilis Brownlee 3.5': 'Agilis Brownlee 3.5 wetsuit', 'Gafas suecas azules': 'Blue Swedish goggles',
  'Gafas Ultima Air Titanium': 'Ultima Air Titanium goggles', 'Chaleco lastrado': 'Weighted vest', 'Neopreno Wave 1': 'Wave 1 wetsuit',
  'Arrastre de rueda de coche': 'Car tyre drag', 'Mochila de travesía 50 L': '50 L trekking backpack', Descalzo: 'Barefoot', 'Bici de carbono': 'Carbon bike',
};

/** Nombre y nota de un artículo en el idioma elegido. Las notas llegan ya traducidas en material.json. */
export const gearText = (item, language) => {
  if (language === 'es') return { nombre: item.nombre, nota: item.nota, notaLang: 'es' };
  return {
    nombre: NAMES[item.nombre] ?? item.nombre.replace(/[A-ZÁÉÍÓÚ][a-záéíóú]+/g, (word) => WORDS[word] ?? word),
    nota: item.notaEn ?? item.nota,
    notaLang: item.notaEn ? 'en' : 'es',
  };
};

export const reachedLimit = (item) => Boolean(item.limite) && item.km >= item.limite;

const yearsAgo = (years) => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - years);
  return date.toISOString().slice(0, 10);
};

// Garmin no dice cuándo se usó por última vez: se cuentan las de los últimos 3 años
// que no han llegado a su límite, y cualquiera a la que se le sumen km a partir de ahora.
export const inUse = (item) =>
  !item.hasta && !reachedLimit(item) && (item.desde >= yearsAgo(3) || (item.ultimo ?? '') >= yearsAgo(1));

/** Las carreras de la web en las que se usó un artículo. */
export const racesWith = (item, data) => RACES.filter((race) => data.carreras[race.date]?.includes(item.id));

export const gearOf = (race, data) =>
  (data.carreras[race.date] ?? []).map((id) => data.items.find((item) => item.id === id)).filter(Boolean);
