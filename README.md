# Pobre Fit · Configurador de Empaque

Herramienta de diseño 100% en 2D (SVG vectorial, sin Three.js) para personalizar
el empaque de Pobre Fit y exportar el arte final listo para imprenta.

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abre la URL que muestre la terminal (normalmente `http://localhost:5173`).

## Build de producción

```bash
npm run build
npm run preview
```

## Estructura

- `src/App.jsx` — layout principal: grid de 4 vistas + panel de personalización.
- `src/components/PackageFront.jsx` / `PackageBack.jsx` / `PackageSide.jsx` — las 4 caras del empaque, en SVG puro (se recolorean instantáneamente vía props, sin regenerar imágenes).
- `src/components/Logo.jsx` — las 3 variantes de logo.
- `src/utils/patterns.jsx` — los 4 estilos de patrón cajamarquino (rombos, greca escalonada, zigzag, líneas).
- `src/utils/color.js` — helpers para oscurecer/aclarar el color base (tinta y crema derivados automáticamente).
- `src/utils/exportPdf.js` — genera el PDF de 2 páginas (frente + reverso) con `html2canvas` + `jsPDF`.

## Ajustar el tamaño real de impresión

En `src/utils/exportPdf.js`:

```js
export const PANEL_WIDTH_MM = 120;
export const PANEL_HEIGHT_MM = 70;
```

Estos valores son un supuesto razonable para un flow-pack de 35g. Cámbialos por
las medidas exactas de tu ficha técnica de imprenta antes de producir en masa.

## Notas

- El código de barras en la vista trasera es **ilustrativo** (no escaneable). Si necesitas uno real, se puede integrar una librería como `jsbarcode`.
- Los valores nutricionales son de ejemplo — reemplázalos por los de tu análisis bromatológico real en `src/components/PackageBack.jsx` (`NUTRITION_ROWS`).
