// Gate de contraste del sistema de diseño (portado de la web anterior).
// Parsea los tokens de src/css/custom.css (:root = oscuro, [data-theme='light'])
// y falla el build si algún par texto/fondo baja del mínimo WCAG fijado.
// Uso: node scripts/check-contrast.mjs  (también corre antes de `npm run build`)
import fs from 'fs';

function hexToRgb(hex) {
  const h = hex.replace('#', '').trim();
  const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6);
  const n = parseInt(v, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const lum = (hex) => { const { r, g, b } = hexToRgb(hex); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); };
const contrast = (a, b) => {
  const L1 = lum(a); const L2 = lum(b);
  return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
};
function vars(block) {
  const out = {};
  for (const m of block.matchAll(/--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,8})/g)) out[m[1]] = m[2];
  return out;
}

const css = fs.readFileSync(new URL('../src/css/custom.css', import.meta.url), 'utf8');
const darkMatch = css.match(/:root\s*\{([\s\S]*?)\n  \}/);
const lightMatch = css.match(/\[data-theme='light'\]\s*\{([\s\S]*?)\n  \}/);
if (!darkMatch || !lightMatch) { console.error('No se pudo parsear custom.css'); process.exit(1); }
const dark = vars(darkMatch[1]);
const light = vars(lightMatch[1]);

// [fg, bg, mínimo, etiqueta] — pares texto/fondo reales del sitio.
const checks = [
  ['color-champagne', 'color-background', 4.5, 'titulares/texto sobre fondo'],
  ['color-champagne', 'color-surface-elevated', 4.5, 'texto sobre tarjeta'],
  ['color-muted', 'color-background', 4.5, 'texto secundario sobre fondo'],
  ['color-muted', 'color-surface', 4.5, 'texto secundario sobre superficie'],
  ['color-primary', 'color-background', 4.5, 'acento/enlaces sobre fondo'],
  ['color-primary', 'color-surface', 4.5, 'acento/enlaces sobre superficie'],
  ['color-primary-deep', 'color-background', 4.5, 'esmeralda profundo sobre fondo'],
  ['color-warning', 'color-background', 4.5, 'avisos sobre fondo'],
  ['code-string', 'color-background', 4.5, 'cadenas de código'],
  ['code-number', 'color-background', 4.5, 'números de código'],
  ['code-comment', 'color-background', 4.5, 'comentarios de código'],
  ['code-lineno', 'color-background', 4.5, 'números de línea'],
];

function run(name, tokens) {
  let fail = 0;
  console.log(`\n[${name}]`);
  for (const [fg, bg, min, label] of checks) {
    const a = tokens[fg]; const b = tokens[bg];
    if (!a || !b) { console.log(`  SKIP ${label} (falta token)`); continue; }
    const r = contrast(a, b);
    const ok = r >= min;
    if (!ok) fail++;
    console.log(`  ${ok ? 'OK  ' : 'FAIL'} ${label}: ${r.toFixed(2)} (min ${min})  ${a} sobre ${b}`);
  }
  for (const [fg, bg, min, label] of checks) {
    if (!tokens[fg] || !tokens[bg]) fail++;
  }
  return fail;
}

let fails = 0;
fails += run('dark', dark);
fails += run('light', light);
if (fails) { console.error(`\nContraste insuficiente: ${fails} problema(s)`); process.exit(1); }
console.log('\nContraste OK en ambos temas.');
