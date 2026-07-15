import { COLOR_OPTIONS } from '../utils/photoAssets.js';

export default function QuickCompare({ colorId, onChange, onOpenLightbox }) {
  return (
    <div className="w-full max-w-3xl bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg shadow-black/10 border border-white/40">
      <p className="text-[11px] font-bold uppercase tracking-wide text-[#6d4a26] mb-3">
        Comparador rápido · los 6 colores a la vez
      </p>
      <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
        {COLOR_OPTIONS.map((c) => {
          const isActive = c.id === colorId;
          return (
            <div
              key={c.id}
              role="button"
              tabIndex={0}
              onClick={() => onChange(c.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onChange(c.id);
                }
              }}
              title={c.label}
              className={`flex-shrink-0 flex flex-col items-center gap-1.5 rounded-xl p-1.5 border-2 transition-all hover:scale-[1.03] cursor-pointer select-none ${
                isActive
                  ? 'border-gold2 bg-gold/10 shadow-sm'
                  : 'border-transparent hover:border-black/10'
              }`}
            >
              <div className="group/thumb relative w-20 h-14 sm:w-24 sm:h-16 rounded-lg overflow-hidden bg-white border border-black/5">
                <img
                  src={c.front}
                  alt={c.label}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover/thumb:scale-110"
                  loading="lazy"
                />
                {onOpenLightbox && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenLightbox(c.front, `${c.label} — frente`);
                    }}
                    aria-label={`Ampliar ${c.label}`}
                    className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover/thumb:bg-black/20 transition-colors opacity-0 group-hover/thumb:opacity-100"
                  >
                    <span className="bg-white/90 text-[#3a2410] text-xs rounded-full w-6 h-6 flex items-center justify-center shadow">
                      🔍
                    </span>
                  </button>
                )}
              </div>
              <span
                className={`text-[10px] font-semibold text-center leading-tight ${
                  isActive ? 'text-[#6d4a26]' : 'text-black/50'
                }`}
              >
                {c.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
