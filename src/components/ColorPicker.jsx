import { COLOR_OPTIONS } from '../utils/photoAssets.js';

export default function ColorPicker({ colorId, onChange }) {
  const active = COLOR_OPTIONS.find((c) => c.id === colorId);

  return (
    <div>
      <p className="text-xs font-bold tracking-wide text-white/50 uppercase mb-3">
        Color del empaque
      </p>
      <div className="flex flex-wrap gap-3">
        {COLOR_OPTIONS.map((c) => (
          <button
            key={c.id}
            title={c.label}
            onClick={() => onChange(c.id)}
            className={`w-9 h-9 rounded-full border-2 transition-transform hover:scale-110 ${
              colorId === c.id
                ? 'border-gold scale-110 shadow-[0_0_0_2px_rgba(232,184,75,0.35)]'
                : 'border-white/15'
            }`}
            style={{ background: c.hex }}
          />
        ))}
      </div>
      {active && (
        <p className="font-serif text-gold/90 text-sm font-bold mt-2 transition-all animate-fadeIn" key={active.id}>
          {active.label}
        </p>
      )}
    </div>
  );
}
