import { useEffect, useState } from 'react';
import { buildUnfoldedDataUrl } from '../utils/exportUnfolded.js';
import { downloadBlob } from '../utils/exportAssets.js';
import Skeleton from './Skeleton.jsx';

function slugifyLabel(label) {
  return label
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function UnfoldedView({ active, sideUrls, onOpenLightbox }) {
  const [dataUrl, setDataUrl] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const ready = Boolean(sideUrls?.left && sideUrls?.right);

  useEffect(() => {
    let cancelled = false;
    setDataUrl(null);
    if (!ready) return undefined;
    buildUnfoldedDataUrl(active, sideUrls)
      .then((url) => {
        if (!cancelled) setDataUrl(url);
      })
      .catch((err) => console.error('No se pudo generar la vista desplegada:', err));
    return () => {
      cancelled = true;
    };
  }, [active, sideUrls, ready]);

  async function handleDownload() {
    if (!dataUrl) return;
    setIsDownloading(true);
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const slug = slugifyLabel(active.label);
      downloadBlob(blob, `pobre-fit-${slug}-desplegado.png`);
    } catch (err) {
      console.error(err);
      alert('No se pudo descargar la lámina desplegada.');
    } finally {
      setIsDownloading(false);
    }
  }

  async function handleCopy() {
    if (!dataUrl) return;
    setIsCopying(true);
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } else {
        alert('Tu navegador no soporta copiar imágenes al portapapeles. Usa el botón de descarga.');
      }
    } catch (err) {
      console.error(err);
      alert('No se pudo copiar la imagen al portapapeles.');
    } finally {
      setIsCopying(false);
    }
  }

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg shadow-black/10 border border-white/40 w-full max-w-3xl">
      <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[#6d4a26]">
          Vista desplegada completa (ficha de imprenta)
        </p>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            disabled={!dataUrl || isCopying}
            className="flex-shrink-0 text-[11px] font-bold uppercase tracking-wide bg-white text-[#3a2410] border border-[#3a2410]/20 rounded-lg px-3 py-1.5 hover:bg-black/5 transition-colors disabled:opacity-40"
          >
            {copied ? '✓ Copiado' : isCopying ? 'Copiando…' : '⧉ Copiar'}
          </button>
          <button
            onClick={handleDownload}
            disabled={!dataUrl || isDownloading}
            className="flex-shrink-0 text-[11px] font-bold uppercase tracking-wide bg-[#3a2410] text-gold rounded-lg px-3 py-1.5 hover:bg-[#4a2f16] transition-colors disabled:opacity-40"
          >
            {isDownloading ? 'Descargando…' : '⬇ PNG'}
          </button>
        </div>
      </div>
      <div className="rounded-xl overflow-hidden bg-white border border-black/5 min-h-[140px] flex items-center justify-center">
        {dataUrl ? (
          <button
            type="button"
            onClick={() => onOpenLightbox && onOpenLightbox(dataUrl, `Vista desplegada — ${active.label}`)}
            className="w-full block relative group"
            aria-label="Ampliar vista desplegada"
          >
            <img
              src={dataUrl}
              alt={`Vista desplegada del empaque — ${active.label}`}
              className="w-full h-auto block animate-fadeIn"
            />
            {onOpenLightbox && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors opacity-0 group-hover:opacity-100">
                <span className="bg-white/90 text-[#3a2410] text-lg rounded-full w-9 h-9 flex items-center justify-center shadow-lg">
                  🔍
                </span>
              </span>
            )}
          </button>
        ) : (
          <div className="w-full">
            <Skeleton className="w-full h-40" />
            <p className="text-xs text-black/30 text-center py-2">
              {ready ? 'Generando lámina…' : 'Procesando costados…'}
            </p>
          </div>
        )}
      </div>
      <p className="text-[#5a4429]/60 text-[11px] mt-2">
        Costado izquierdo + frente + costado derecho + reverso, unidos en una sola lámina con
        líneas de doblez — referencia rápida para imprenta.
      </p>
    </div>
  );
}
