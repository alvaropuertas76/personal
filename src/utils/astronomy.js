import { MESSIER } from '../data/messier';
import { liveUrl } from './liveData';
import { formatDate, formatNumber } from './races';

/*
 * Las fotos se leen de astronomia.json, en la rama "datos". Los ficheros están en la carpeta astronomia/:
 * [{ "foto": "m42.jpg", "objeto": "M42" (o "M81 y M82"), "nombre": "...", "nombreEn": "...", "tipo": "nebulosa" | "galaxia" | "cumulo" | "solar" | "otro",
 *    "constelacion": "...", "constelacionEn": "...", "distancia": "...", "distanciaEn": "...", "fecha": "2026-12-30", "minutos": 45,
 *    "nota": "...", "notaEn": "...", "portada": true }]
 * Si el objeto es de Messier, el nombre, el tipo y la constelación se pueden omitir.
 */
export const PHOTO_FILE = 'astronomia.json';

export const TYPE_NAMES = {
  nebulosa: { es: 'Nebulosa', en: 'Nebula', plural: { es: 'Nebulosas', en: 'Nebulae' } },
  galaxia: { es: 'Galaxia', en: 'Galaxy', plural: { es: 'Galaxias', en: 'Galaxies' } },
  cumulo: { es: 'Cúmulo de estrellas', en: 'Star cluster', plural: { es: 'Cúmulos', en: 'Clusters' } },
  solar: { es: 'Sistema solar', en: 'Solar system', plural: { es: 'Luna y Sol', en: 'Moon and Sun' } },
  otro: { es: 'Otro', en: 'Other', plural: { es: 'Otros', en: 'Others' } },
};

const exposure = (minutes, language) => {
  if (minutes < 60) return `${formatNumber(minutes, language)} min`;
  const rest = Math.round(minutes % 60);
  return `${Math.floor(minutes / 60)} h${rest ? ` ${rest} min` : ''}`;
};

/** Completa cada foto con los datos del catálogo y la deja lista para pintar, de la más nueva a la más antigua. */
export function readPhotos(data, language) {
  const pick = (item, field) => (language === 'en' && item[`${field}En`]) || item[field];
  return [...(data ?? [])]
    .sort((a, b) => (b.fecha ?? '').localeCompare(a.fecha ?? ''))
    .map((item) => {
      const numbers = [...(item.objeto ?? '').matchAll(/\bM ?(\d+)\b/g)].map((match) => Number(match[1])).filter((number) => MESSIER[number - 1]);
      const known = MESSIER[numbers[0] - 1];
      const name = pick(item, 'nombre') ?? known?.name?.[language] ?? item.objeto;
      return {
        id: item.foto.replace(/\.\w+$/, ''),
        url: liveUrl(`astronomia/${item.foto}`),
        numbers,
        name,
        code: item.objeto === name ? undefined : item.objeto,
        type: item.tipo ?? known?.type ?? 'otro',
        constellation: pick(item, 'constelacion') ?? known?.constellation[language],
        distance: pick(item, 'distancia'),
        date: item.fecha && formatDate(item.fecha, language),
        exposure: item.minutos && exposure(item.minutos, language),
        note: pick(item, 'nota'),
        cover: item.portada,
      };
    });
}
