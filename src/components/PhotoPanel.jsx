import { forwardRef } from 'react';
import { useCrossFade } from '../hooks/useCrossFade.js';

// NOTA: el `ref` se ancla SOLO al div con la imagen (lo que captura html2canvas
// para el PDF). El botón de lupa vive fuera de ese div, como hermano absoluto,
// para que nunca aparezca en el PDF exportado.
const PhotoPanel = forwardRef(function PhotoPanel({ src, alt, className = '', onOpenLightbox }, ref) {
  const { displaySrc, fading } = useCrossFade(src);

  return (
    <div className="relative">
      <div
        ref={ref}
        className={`bg-white rounded-xl overflow-hidden flex items-center justify-center shadow-md shadow-black/10 transition-transform duration-300 hover:scale-[1.012] hover:shadow-xl hover:-translate-y-0.5 ${className}`}
      >
        <img
          src={displaySrc}
          alt={alt}
          className={`w-full h-auto block transition-opacity duration-200 ${
            fading ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>
      {onOpenLightbox && (
        <button
          type="button"
          onClick={() => onOpenLightbox(src, alt)}
          className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/10 rounded-xl transition-colors opacity-0 hover:opacity-100"
          aria-label={`Ampliar ${alt}`}
        >
          <span className="bg-white/90 text-[#3a2410] text-lg rounded-full w-9 h-9 flex items-center justify-center shadow-lg">
            🔍
          </span>
        </button>
      )}
    </div>
  );
});

export default PhotoPanel;
