import initial from '../data/material.json';
import { useLiveData } from './liveData';
import { RACES } from './races';

/** Material de Garmin: se actualiza a diario; si no se puede leer, vale la copia de la web. */
export const useGear = () => useLiveData('material.json', initial).data;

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
