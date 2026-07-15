function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

const PANEL_HEIGHT = 380;
const GAP = 30;
const SIDE_MARGIN = 24;
const TOP_MARGIN = 50;
const BOTTOM_MARGIN = 46;

const LABELS = ['COSTADO IZQUIERDO', 'FRENTE', 'COSTADO DERECHO', 'REVERSO'];

/**
 * Genera una lámina "desdoblada" del empaque: costado izq. + frente + costado der. + reverso
 * unidos en una sola imagen, con líneas de doblez punteadas, al estilo de una ficha técnica
 * de imprenta.
 */
export async function buildUnfoldedCanvas(active, sideUrls) {
  if (!active || !sideUrls?.left || !sideUrls?.right) return null;

  const [leftImg, frontImg, rightImg, backImg] = await Promise.all([
    loadImage(sideUrls.left),
    loadImage(active.front),
    loadImage(sideUrls.right),
    loadImage(active.back),
  ]);

  const rawImgs = [leftImg, frontImg, rightImg, backImg];
  const scaled = rawImgs.map((img) => {
    const scale = PANEL_HEIGHT / img.height;
    return { img, w: img.width * scale, h: PANEL_HEIGHT };
  });

  const totalW =
    scaled.reduce((sum, p) => sum + p.w, 0) + GAP * (scaled.length - 1) + SIDE_MARGIN * 2;
  const totalH = TOP_MARGIN + PANEL_HEIGHT + BOTTOM_MARGIN;

  const canvas = document.createElement('canvas');
  canvas.width = totalW;
  canvas.height = totalH;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, totalW, totalH);

  let x = SIDE_MARGIN;
  scaled.forEach((p, i) => {
    ctx.drawImage(p.img, x, TOP_MARGIN, p.w, p.h);

    ctx.fillStyle = '#3a2410';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(LABELS[i], x + p.w / 2, TOP_MARGIN - 16);

    ctx.strokeStyle = 'rgba(58,36,16,0.25)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, TOP_MARGIN, p.w, p.h);

    x += p.w;

    if (i < scaled.length - 1) {
      ctx.save();
      ctx.strokeStyle = '#c9932f';
      ctx.setLineDash([7, 6]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + GAP / 2, TOP_MARGIN - 8);
      ctx.lineTo(x + GAP / 2, TOP_MARGIN + PANEL_HEIGHT + 8);
      ctx.stroke();
      ctx.restore();
      x += GAP;
    }
  });

  ctx.fillStyle = '#8a6a3a';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    `Pobre Fit · Vista desplegada de empaque · ${active.label}`,
    SIDE_MARGIN,
    totalH - 18
  );
  ctx.font = '10px sans-serif';
  ctx.fillStyle = '#a98956';
  ctx.fillText(
    'Líneas punteadas = doblez. Referencial, no reemplaza la ficha técnica de imprenta.',
    SIDE_MARGIN,
    totalH - 4
  );

  return canvas;
}

export async function buildUnfoldedDataUrl(active, sideUrls) {
  const canvas = await buildUnfoldedCanvas(active, sideUrls);
  return canvas ? canvas.toDataURL('image/png') : null;
}
