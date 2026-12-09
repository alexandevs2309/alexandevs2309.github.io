import fs from 'fs';

function hexToRgb(hex) {
  const h = hex.replace('#', '').trim();
  const v = h.length === 3 ? h.split('').map(c=>c+c).join('') : h.slice(0,6);
  const n = parseInt(v, 16);
  return { r: (n>>16)&255, g: (n>>8)&255, b: n&255 };
}
function lin(c){ c=c/255; return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4); }
function lum(hex){ const {r,g,b}=hexToRgb(hex); return 0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b); }
function contrast(a,b){ const L1=lum(a), L2=lum(b); const hi=Math.max(L1,L2), lo=Math.min(L1,L2); return (hi+0.05)/(lo+0.05); }
function vars(block){ const out={}; for (const m of block.matchAll(/--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,8})/g)) out[m[1]]=m[2]; return out; }

const css = fs.readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const root = css.match(/:root\s*\{([\s\S]*?)\n\}/);
const lightm = css.match(/:root\[data-theme="light"\]\s*\{([\s\S]*?)\n\}/);
if (!root || !lightm) { console.error('Could not parse tokens.css'); process.exit(1); }
const dark = vars(root[1]);
const light = vars(lightm[1]);

const checks = [
  ['texto','abismo',4.5,'texto/abismo'],
  ['texto-2','abismo',4.5,'texto-2/abismo'],
  ['texto','tinta',4.5,'texto/tinta'],
  ['texto','musgo',4.5,'texto/musgo'],
  ['esmeralda','abismo',4.5,'esmeralda/abismo (accion)'],
  ['jade','abismo',4.5,'jade/abismo'],
  ['oro','abismo',4.5,'oro/abismo (sello)'],
  ['oro-palido','abismo',4.5,'oro-palido/abismo'],
  ['cian','abismo',4.5,'cian/abismo (experimental)'],
  ['carmin','abismo',3.0,'carmin/abismo (estado UI)'],
  ['texto-3','abismo',3.0,'texto-3/abismo (UI secundario)'],
  ['borde-fuerte','abismo',3.0,'borde-fuerte/abismo (UI)'],
];

function run(name, t) {
  let fail = 0;
  console.log(`\n[${name}]`);
  for (const [fg,bg,min,label] of checks) {
    const a=t[fg], b=t[bg];
    if (!a||!b) { console.log(`  SKIP ${label} (missing)`); continue; }
    const r = contrast(a,b);
    const ok = r >= min;
    if (!ok) fail++;
    console.log(`  ${ok?'OK':'FAIL'} ${label}: ${r.toFixed(2)} (min ${min})  ${a} on ${b}`);
  }
  return fail;
}

let fails = 0;
fails += run('dark', dark);
fails += run('light', light);
if (fails) { console.error(`\nContrast check failed: ${fails} issue(s)`); process.exit(1); }
console.log('\nContrast check passed.');
