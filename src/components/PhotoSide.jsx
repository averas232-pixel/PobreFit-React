import { useEffect, useState } from 'react';
import { loadBaseImage, recolorImageToDataUrl } from '../utils/recolorPhoto.js';
import { SIDE_PHOTOS } from '../utils/photoAssets.js';
import Skeleton from './Skeleton.jsx';

export default function PhotoSide({ side = 'left', targetHex, className = '', onReady, onOpenLightbox }) {
  const src = SIDE_PHOTOS[side];
  const [dataUrl, setDataUrl] = useState(null);
  const [justReady, setJustReady] = useState(false);
  const label = side === 'left' ? 'izquierdo' : 'derecho';

  useEffect(() => {
    let cancelled = false;
    let readyTimeout;
    setDataUrl(null);
    setJustReady(false);

    loadBaseImage(src)
      .then((base) => {
        if (cancelled) return;
        const url = recolorImageToDataUrl(base.imageData, base.ref, targetHex, base.width, base.height);
        setDataUrl(url);
        setJustReady(true);
        if (onReady) onReady(url);
        readyTimeout = setTimeout(() => setJustReady(false), 1400);
      })
      .catch((err) => console.error('No se pudo procesar la foto de costado:', err));

    return () => {
      cancelled = true;
      if (readyTimeout) clearTimeout(readyTimeout);
    };
  }, [src, targetHex, onReady]);

  return (
    <div
      className={`relative bg-white rounded-xl overflow-hidden flex items-center justify-center min-h-[160px] shadow-md shadow-black/10 transition-transform duration-300 hover:scale-[1.012] hover:shadow-xl hover:-translate-y-0.5 ${className}`}
    >
      {dataUrl ? (
        <>
          <img
            src={dataUrl}
            alt={`Costado ${label}`}
            className="w-full h-auto block animate-fadeIn"
          />
          {justReady && (
            <span className="absolute top-2 right-2 bg-gold text-[#241a0d] text-xs font-black w-6 h-6 rounded-full flex items-center justify-center shadow-lg animate-popIn">
              ✓
            </span>
          )}
          {onOpenLightbox && (
            <button
              type="button"
              onClick={() => onOpenLightbox(dataUrl, `Costado ${label}`)}
              className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/10 transition-colors opacity-0 hover:opacity-100"
              aria-label={`Ampliar costado ${label}`}
            >
              <span className="bg-white/90 text-[#3a2410] text-lg rounded-full w-9 h-9 flex items-center justify-center shadow-lg">
                🔍
              </span>
            </button>
          )}
        </>
      ) : (
        <Skeleton className="w-full h-40" />
      )}
    </div>
  );
}
