import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

// Dimensiones físicas asumidas para el panel plano de un empaque flow-pack
// de 35g. Ajusta estos valores a tu ficha técnica real de impresión.
export const PANEL_WIDTH_MM = 120;
export const PANEL_HEIGHT_MM = 70;

async function captureElement(el) {
  const canvas = await html2canvas(el, {
    scale: 4, // ~alta resolución para impresión
    backgroundColor: '#ffffff',
    useCORS: true,
  });
  return canvas.toDataURL('image/png', 1.0);
}

/**
 * Genera un PDF de 2 páginas (frente y reverso) a escala real de impresión.
 * @param {HTMLElement} frontEl - contenedor de la vista frontal
 * @param {HTMLElement} backEl - contenedor de la vista trasera
 */
export async function exportPackagingPdf(frontEl, backEl) {
  if (!frontEl || !backEl) {
    throw new Error('Faltan referencias de las vistas frontal/trasera.');
  }

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: [PANEL_WIDTH_MM, PANEL_HEIGHT_MM],
  });

  const frontImg = await captureElement(frontEl);
  pdf.addImage(frontImg, 'PNG', 0, 0, PANEL_WIDTH_MM, PANEL_HEIGHT_MM);

  pdf.addPage([PANEL_WIDTH_MM, PANEL_HEIGHT_MM], 'landscape');
  const backImg = await captureElement(backEl);
  pdf.addImage(backImg, 'PNG', 0, 0, PANEL_WIDTH_MM, PANEL_HEIGHT_MM);

  pdf.save('pobre-fit-empaque-imprimir.pdf');
}
