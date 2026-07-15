function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const bigint = parseInt(clean, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

function mix(c1, c2, t) {
  return {
    r: Math.round(c1.r + (c2.r - c1.r) * t),
    g: Math.round(c1.g + (c2.g - c1.g) * t),
    b: Math.round(c1.b + (c2.b - c1.b) * t),
  };
}

function rgbToCss({ r, g, b }) {
  return `rgb(${r}, ${g}, ${b})`;
}

// Tonos base del gradiente original (crema andino -> tierra oscura)
const CREAM = { r: 233, g: 220, b: 192 }; // #e9dcc0
const DARK = { r: 42, g: 26, b: 12 };

/**
 * Genera el gradiente radial de fondo, tiñéndolo suavemente hacia el color de
 * empaque activo, manteniendo la sensación cálida/andina del diseño original.
 */
export function backgroundForColor(hex) {
  const target = hexToRgb(hex);
  const mid = mix(CREAM, target, 0.55);
  const outer = mix(target, DARK, 0.55);
  return `radial-gradient(circle at 30% 20%, ${rgbToCss(CREAM)} 0%, ${rgbToCss(mid)} 35%, ${rgbToCss(
    target
  )} 70%, ${rgbToCss(outer)} 100%)`;
}
