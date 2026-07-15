export function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0; const l = (max + min) / 2;
  const d = max - min;
  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return { h, s, l };
}

export function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

export function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return rgbToHsl(r, g, b);
}

/** Detecta automáticamente el matiz/saturación/luz dominantes de una foto */
export function detectDominantHue(imageData) {
  const data = imageData.data;
  const buckets = new Array(36).fill(0);
  for (let i = 0; i < data.length; i += 16) {
    const { h, s, l } = rgbToHsl(data[i], data[i + 1], data[i + 2]);
    if (s > 0.15 && l > 0.25 && l < 0.85) buckets[Math.floor(h / 10) % 36]++;
  }
  let best = 0;
  for (let i = 1; i < 36; i++) if (buckets[i] > buckets[best]) best = i;
  let satSum = 0, lightSum = 0, n = 0;
  for (let i = 0; i < data.length; i += 16) {
    const { h, s, l } = rgbToHsl(data[i], data[i + 1], data[i + 2]);
    if (Math.abs(h - (best * 10 + 5)) < 20 && s > 0.15) { satSum += s; lightSum += l; n++; }
  }
  return { hue: best * 10 + 5, sat: n ? satSum / n : 0.4, light: n ? lightSum / n : 0.6 };
}

/** Recolorea una ImageData rotando el matiz hacia targetHex, preservando textura/sombras reales */
export function recolorImageToDataUrl(imageData, baseRef, targetHex, width, height) {
  const target = hexToHsl(targetHex);
  const hueDelta = target.h - baseRef.hue;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const out = ctx.createImageData(width, height);
  const src = imageData.data;
  const dst = out.data;

  for (let i = 0; i < src.length; i += 4) {
    const { h, s, l } = rgbToHsl(src[i], src[i + 1], src[i + 2]);
    const newH = h + hueDelta;
    const newS = Math.min(1, Math.max(0, s + (target.s - baseRef.sat) * 0.8));
    const newL = Math.min(1, Math.max(0, l + (target.l - baseRef.light) * 0.35));
    const [r, g, b] = hslToRgb(newH, newS, newL);
    dst[i] = r; dst[i + 1] = g; dst[i + 2] = b; dst[i + 3] = src[i + 3];
  }
  ctx.putImageData(out, 0, 0);
  return canvas.toDataURL('image/png');
}

/** Carga una imagen y extrae su ImageData + referencia de color dominante (con caché por src) */
const baseCache = {};
export function loadBaseImage(src) {
  if (baseCache[src]) return baseCache[src];
  const promise = new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const ref = detectDominantHue(imageData);
        resolve({ imageData, ref, width: canvas.width, height: canvas.height });
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = reject;
    img.src = src;
  });
  baseCache[src] = promise;
  return promise;
}
