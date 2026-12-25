import { useEffect, useState } from 'react';

// Datos que se actualizan a diario en la rama "datos" del repositorio.
// La web los lee al abrirse, así que no hace falta volver a publicarla.
const LIVE_URL = 'https://raw.githubusercontent.com/alvaropuertas76/personal/datos/';

/** Dirección de un fichero de la rama de datos, por ejemplo una imagen. */
export const liveUrl = (file) => LIVE_URL + file;

/** Devuelve `initial` y lo sustituye por la versión más reciente si se puede leer. */
export function useLiveData(file, initial = null) {
  const [state, setState] = useState({ data: initial, loading: true });

  useEffect(() => {
    const controller = new AbortController();
    fetch(LIVE_URL + file, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => setState({ data, loading: false }))
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.warn(`Datos en directo no disponibles (${file}):`, error.message);
        setState((current) => ({ ...current, loading: false }));
      });
    return () => controller.abort();
  }, [file]);

  return state;
}
