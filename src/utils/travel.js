import { liveUrl } from './liveData';
import { formatDate } from './races';
import { countryName } from './worldMap';

/*
 * Los viajes se leen de viajes.json, en la rama "datos". Las fotos están en la carpeta viajes/:
 * [{ "id": "egipto-2019", "titulo": "...", "tituloEn": "...", "paises": ["EG"], "fecha": "2019-08" (o "2019", o "2019-08-14"), "dias": 10,
 *    "resumen": "...", "resumenEn": "...", "texto": "párrafos separados por una línea en blanco", "textoEn": "...",
 *    "visto": [{ "nombre": "...", "nombreEn": "...", "nota": "...", "notaEn": "..." }],
 *    "carreras": ["id de la carrera"],
 *    "fotos": [{ "foto": "egipto-1.jpg", "pie": "...", "pieEn": "...", "encuadre": "bottom" }] }]
 * La primera foto es la portada. "encuadre" es la parte que se ve en la miniatura (object-position); si falta, el centro.
 */
export const TRIPS_FILE = 'viajes.json';

/** Campo de `item` en el idioma elegido, o en español si no está traducido. */
export const localField = (item, field, language) => (language === 'en' && item[`${field}En`]) || item[field];

/** Fecha con la precisión que tenga: año, mes o día. */
export function looseDate(date, language) {
  if (!date || date.length === 4) return date;
  return date.length === 7 ? formatDate(`${date}-01`, language, { month: 'long', year: 'numeric' }) : formatDate(date, language);
}

export function readTrips(data, language) {
  return [...(data ?? [])].sort((a, b) => (b.fecha ?? '').localeCompare(a.fecha ?? '')).map((trip) => ({
    id: trip.id,
    title: localField(trip, 'titulo', language),
    codes: trip.paises ?? [],
    countries: (trip.paises ?? []).map((code) => countryName(code, language)).join(', '),
    date: looseDate(trip.fecha, language),
    days: trip.dias,
    summary: localField(trip, 'resumen', language),
    paragraphs: (localField(trip, 'texto', language) ?? '').split(/\n\s*\n/).filter(Boolean),
    seen: (trip.visto ?? []).map((item) => ({ name: localField(item, 'nombre', language), note: localField(item, 'nota', language) })),
    races: trip.carreras ?? [],
    photos: (trip.fotos ?? []).map((item) => ({ url: liveUrl(`viajes/${item.foto}`), caption: localField(item, 'pie', language) ?? localField(trip, 'titulo', language), position: item.encuadre })),
  }));
}
