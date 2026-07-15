import JSZip from 'jszip';

function slugify(label) {
  return label
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function extFromUrl(url) {
  const match = /\.(png|jpe?g|webp)(\?|#|$)/i.exec(url);
  return match ? match[1].toLowerCase() : 'png';
}

async function fetchAsBlob(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`No se pudo descargar ${url}`);
  return res.blob();
}

function dataUrlToBlob(dataUrl) {
  const [meta, b64] = dataUrl.split(',');
  const mimeMatch = /data:(.*);base64/.exec(meta);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/**
 * Empaqueta en un ZIP las 4 fotos sueltas (frente, reverso, costado izq., costado der.)
 * del color activo, en alta resolución, listas para redes sociales o catálogo.
 */
export async function exportColorPhotosZip(active, sideUrls) {
  if (!active) throw new Error('No hay un color activo.');
  if (!sideUrls?.left || !sideUrls?.right) {
    throw new Error('Los costados aún se están procesando, espera un momento y vuelve a intentar.');
  }

  const zip = new JSZip();
  const slug = slugify(active.label);

  const [frontBlob, backBlob] = await Promise.all([
    fetchAsBlob(active.front),
    fetchAsBlob(active.back),
  ]);

  zip.file(`pobre-fit-${slug}-frente.${extFromUrl(active.front)}`, frontBlob);
  zip.file(`pobre-fit-${slug}-reverso.${extFromUrl(active.back)}`, backBlob);
  zip.file(`pobre-fit-${slug}-costado-izquierdo.png`, dataUrlToBlob(sideUrls.left));
  zip.file(`pobre-fit-${slug}-costado-derecho.png`, dataUrlToBlob(sideUrls.right));

  const blob = await zip.generateAsync({ type: 'blob' });
  downloadBlob(blob, `pobre-fit-${slug}-fotos.zip`);
}
