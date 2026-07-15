import { useEffect } from 'react';

export default function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-6 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="relative max-w-4xl w-full animate-popIn" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-10 right-0 text-white/80 hover:text-white text-xs font-bold uppercase tracking-wide flex items-center gap-1"
        >
          ✕ Cerrar
        </button>
        <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
          <img src={image.src} alt={image.alt || ''} className="w-full h-auto block max-h-[80vh] object-contain" />
        </div>
        {image.alt && <p className="text-white/70 text-xs text-center mt-3">{image.alt}</p>}
      </div>
    </div>
  );
}
