import { useCallback, useRef, useState } from 'react';
import PhotoPanel from './components/PhotoPanel.jsx';
import PhotoSide from './components/PhotoSide.jsx';
import ColorPicker from './components/ColorPicker.jsx';
import TopoBackground from './components/TopoBackground.jsx';
import QuickCompare from './components/QuickCompare.jsx';
import UnfoldedView from './components/UnfoldedView.jsx';
import OriginStory from './components/OriginStory.jsx';
import Lightbox from './components/Lightbox.jsx';
import { COLOR_OPTIONS } from './utils/photoAssets.js';
import { exportPackagingPdf } from './utils/exportPdf.js';
import { exportColorPhotosZip } from './utils/exportAssets.js';
import { backgroundForColor } from './utils/colorTheme.js';
import logo from './assets/logo.svg';

export default function App() {
  const [colorId, setColorId] = useState(COLOR_OPTIONS[0].id);
  const [isExporting, setIsExporting] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [sideUrls, setSideUrls] = useState({ left: null, right: null });
  const [lightboxImage, setLightboxImage] = useState(null);

  const frontRef = useRef(null);
  const backRef = useRef(null);

  const active = COLOR_OPTIONS.find((c) => c.id === colorId) || COLOR_OPTIONS[0];

  function handleColorChange(id) {
    setSideUrls({ left: null, right: null });
    setColorId(id);
  }

  const handleLeftReady = useCallback((url) => {
    setSideUrls((s) => ({ ...s, left: url }));
  }, []);

  const handleRightReady = useCallback((url) => {
    setSideUrls((s) => ({ ...s, right: url }));
  }, []);

  const openLightbox = useCallback((src, alt) => {
    setLightboxImage({ src, alt });
  }, []);

  const closeLightbox = useCallback(() => setLightboxImage(null), []);

  async function handleExport() {
    setIsExporting(true);
    try {
      await exportPackagingPdf(frontRef.current, backRef.current);
    } catch (err) {
      console.error(err);
      alert('No se pudo generar el PDF. Revisa la consola para más detalle.');
    } finally {
      setIsExporting(false);
    }
  }

  async function handleDownloadZip() {
    setIsZipping(true);
    try {
      await exportColorPhotosZip(active, sideUrls);
    } catch (err) {
      console.error(err);
      alert(err.message || 'No se pudo generar el ZIP. Revisa la consola para más detalle.');
    } finally {
      setIsZipping(false);
    }
  }

  return (
    <div
      className="min-h-screen w-full flex flex-col lg:flex-row relative overflow-hidden transition-[background] duration-700"
      style={{ background: backgroundForColor(active.hex) }}
    >
      <TopoBackground />

      {/* ÁREA PRINCIPAL: 4 VISTAS */}
      <main className="relative flex-1 p-6 lg:p-10 flex flex-col items-center gap-8 lg:justify-center">
        <header className="w-full max-w-3xl flex items-center justify-center lg:justify-start gap-3 text-center lg:text-left">
          <img src={logo} alt="Pobre Fit" className="w-12 h-12 flex-shrink-0 drop-shadow-md hidden sm:block" />
          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-black text-[#3a2410]">
              Pobre Fit · Configurador de Empaque
            </h1>
            <p className="text-[#5a4429] text-sm mt-1">
              Mcksor elige el color y previsualiza las 4 caras reales del empaque antes de descargar el PDF de impresión.
            </p>
          </div>
        </header>

        <QuickCompare colorId={colorId} onChange={handleColorChange} onOpenLightbox={openLightbox} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 w-full max-w-3xl">
          <ViewCard label="Delantera">
            <PhotoPanel
              ref={frontRef}
              src={active.front}
              alt={`${active.label} — frente del empaque`}
              onOpenLightbox={openLightbox}
            />
          </ViewCard>

          <ViewCard label="Trasera (info nutricional)">
            <PhotoPanel
              ref={backRef}
              src={active.back}
              alt={`${active.label} — reverso del empaque`}
              onOpenLightbox={openLightbox}
            />
          </ViewCard>

          <ViewCard label="Costado izquierdo">
            <PhotoSide
              side="left"
              targetHex={active.hex}
              onReady={handleLeftReady}
              onOpenLightbox={openLightbox}
            />
          </ViewCard>

          <ViewCard label="Costado derecho">
            <PhotoSide
              side="right"
              targetHex={active.hex}
              onReady={handleRightReady}
              onOpenLightbox={openLightbox}
            />
          </ViewCard>
        </div>

        <p className="text-[#5a4429]/70 text-xs max-w-3xl text-center lg:text-left">
          Nota: frente y reverso son fotos reales por color. Los costados no tienen foto propia por
          color, así que se generan tiñendo automáticamente la foto original hacia el tono elegido.
          Pasa el cursor sobre cualquier vista y haz click en la lupa para ampliarla.
        </p>

        <UnfoldedView active={active} sideUrls={sideUrls} onOpenLightbox={openLightbox} />

        <OriginStory />
      </main>

      {/* PANEL DE PERSONALIZACIÓN */}
      <aside className="relative w-full lg:w-96 bg-panel/95 backdrop-blur-sm p-6 lg:p-8 flex flex-col gap-7 border-l border-white/5">
        <div>
          <h2 className="text-gold font-black text-xl tracking-wide flex items-center gap-2">
            Macarti aqui elige los colore o presiona en las imagenes de los demas empaques jijija
          </h2>
          <p className="text-white/40 text-xs mt-1">
            Herramienta de diseño — no es una tienda. Ajusta y descarga tu arte.
          </p>
        </div>

        <ColorPicker colorId={colorId} onChange={handleColorChange} />

        <div className="flex flex-col gap-3">
          <div>
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="w-full bg-gradient-to-br from-gold to-gold2 text-[#241a0d] font-black uppercase tracking-wide rounded-xl py-4 shadow-lg shadow-black/30 hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-60 disabled:hover:scale-100"
            >
              {isExporting ? 'Generando PDF…' : '⬇ Descargar PDF para impresión'}
            </button>
            {isExporting && (
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mt-2">
                <div className="h-full w-1/3 bg-gold rounded-full animate-indeterminate" />
              </div>
            )}
          </div>

          <div>
            <button
              onClick={handleDownloadZip}
              disabled={isZipping || !sideUrls.left || !sideUrls.right}
              className="w-full bg-white/10 text-white font-black uppercase tracking-wide rounded-xl py-3.5 border border-white/15 hover:bg-white/15 active:scale-[0.98] transition-all disabled:opacity-40 disabled:hover:bg-white/10"
            >
              {isZipping
                ? 'Generando ZIP…'
                : !sideUrls.left || !sideUrls.right
                ? 'Procesando costados…'
                : '📦 Descargar todo (ZIP, 4 fotos)'}
            </button>
            {isZipping && (
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mt-2">
                <div className="h-full w-1/3 bg-gold rounded-full animate-indeterminate" />
              </div>
            )}
          </div>
        </div>
        <p className="text-white/30 text-[11px] -mt-4">
          El PDF incluye frente y reverso a escala real (120×70&nbsp;mm). El ZIP trae las 4 fotos
          sueltas en alta resolución, listas para redes sociales o catálogo
        </p>

        <div className="mt-2 pt-6 border-t border-white/10">
          <p className="text-white/35 text-[11px] leading-relaxed">
            Esta herramienta fue creada por Antony Vera
          </p>
        </div>
      </aside>

      <Lightbox image={lightboxImage} onClose={closeLightbox} />
    </div>
  );
}

function ViewCard({ label, children }) {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg shadow-black/10 border border-white/40">
      <p className="text-[11px] font-bold uppercase tracking-wide text-[#6d4a26] mb-2">
        {label}
      </p>
      {children}
    </div>
  );
}
