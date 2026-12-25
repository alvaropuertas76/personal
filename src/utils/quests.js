import schedule from '../data/schedule.json';
import { RACES, isFinished } from './races';

// Cada reto busca sus carreras por el principio del id de races.json y, si aún no
// está hecho, la cita por el título de schedule.json. Se actualiza solo al añadirlas.
const quest = (key, es, en, upcoming) => {
  const raced = RACES.filter((race) => race.id.startsWith(key));
  return {
    key,
    es,
    en,
    done: raced.filter(isFinished),
    attempts: raced.filter((race) => !isFinished(race)),
    next: schedule.races.find((race) => race.title === upcoming),
  };
};

export const MAJORS = [
  quest('maraton-de-nueva-york', 'Nueva York', 'New York'),
  quest('maraton-de-berlin', 'Berlín', 'Berlin'),
  quest('maraton-de-chicago', 'Chicago', 'Chicago'),
  quest('maraton-de-boston', 'Boston', 'Boston'),
  quest('maraton-de-londres', 'Londres', 'London'),
  quest('maraton-de-tokio', 'Tokio', 'Tokyo', 'Maratón de Tokio'),
];

export const DESERTS = [
  quest('atacama-crossing', 'Atacama', 'Atacama', 'Atacama Crossing'),
  quest('gobi-march', 'Gobi', 'Gobi', 'Gobi March'),
  quest('namib-race', 'Namib', 'Namib', 'Namib Race'),
  quest('the-last-desert', 'Antártida', 'Antarctica', 'The Last Desert'),
];
