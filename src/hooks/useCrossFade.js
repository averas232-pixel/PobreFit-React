import { useEffect, useState } from 'react';

/**
 * Cuando `src` cambia, mantiene la imagen anterior visible mientras hace fade-out,
 * y solo entonces cambia al nuevo src (que entra con fade-in vía CSS). Evita el
 * "salto" brusco al cambiar de color.
 */
export function useCrossFade(src, duration = 180) {
  const [displaySrc, setDisplaySrc] = useState(src);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (src === displaySrc) return undefined;
    setFading(true);
    const timeout = setTimeout(() => {
      setDisplaySrc(src);
      setFading(false);
    }, duration);
    return () => clearTimeout(timeout);
    // displaySrc se excluye a propósito: solo queremos reaccionar a cambios de `src`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, duration]);

  return { displaySrc, fading };
}
