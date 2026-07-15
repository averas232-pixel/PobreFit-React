// Genera líneas de "curvas de nivel" suaves y onduladas, tipo mapa topográfico,
// como textura de fondo muy discreta (no es un mapa real, es un motivo abstracto).

function buildContourPath(baseY, amplitude, frequency, phase, width = 1600, step = 20) {
  let d = '';
  for (let x = -40; x <= width + 40; x += step) {
    const y = baseY + Math.sin(x * frequency + phase) * amplitude;
    d += (x === -40 ? `M${x},${y.toFixed(1)} ` : `L${x},${y.toFixed(1)} `);
  }
  return d;
}

const ROWS = 14;

export default function TopoBackground({ className = '' }) {
  const paths = Array.from({ length: ROWS }).map((_, i) => {
    const baseY = 20 + i * 68;
    const amplitude = 22 + (i % 4) * 8;
    const frequency = 0.006 + (i % 3) * 0.0015;
    const phase = i * 1.3;
    return buildContourPath(baseY, amplitude, frequency, phase);
  });

  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none select-none ${className}`}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="#4a2f18" strokeWidth="1.3" opacity="0.14">
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
