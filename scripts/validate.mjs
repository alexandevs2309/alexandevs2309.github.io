#!/usr/bin/env node
/**
 * Validación post-build del sitio BASILISCO: rutas clave, sitemap,
 * robots.txt y resolución de enlaces internos en el HTML generado.
 * Uso: npm run build && npm run validate
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BUILD = resolve('build');
let failures = 0;
const ok = (cond, label) => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}`);
  if (!cond) failures++;
};

ok(existsSync(BUILD), 'Existe build/');

const REQUIRED_ROUTES = [
  'index.html',
  'playground/index.html',
  'install/index.html',
  'status/index.html',
  'examples/index.html',
  'community/index.html',
  'search/index.html',
  'learn/intro/index.html',
  'learn/introduccion/index.html',
  'language/index.html',
  'ecosystem/index.html',
  'docs/intro/index.html',
  'docs/next/intro/index.html',
  'robots.txt',
  'llms.txt',
  'sitemap.xml',
  'img/logo.svg',
  'img/favicon.svg',
  '404.html',
];
for (const r of REQUIRED_ROUTES) ok(existsSync(join(BUILD, r)), `Ruta: /${r}`);

const sitemap = existsSync(join(BUILD, 'sitemap.xml')) ? readFileSync(join(BUILD, 'sitemap.xml'), 'utf8') : '';
const urlCount = (sitemap.match(/<loc>/g) ?? []).length;
ok(urlCount >= 100, `Sitemap con >=100 URLs (reales: ${urlCount})`);
ok(sitemap.includes('https://basilisco.lat/install'), 'Sitemap incluye /install con dominio canónico');

/** Recolecta hrefs/srcs internos de los HTML clave y verifica que el destino exista en build/. */
function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* htmlFiles(p);
    else if (name.endsWith('.html')) yield p;
  }
}
const routeExists = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return existsSync(join(BUILD, 'index.html'));
  const rel = clean.replace(/^\//, '');
  return (
    existsSync(join(BUILD, rel)) ||
    existsSync(join(BUILD, rel, 'index.html')) ||
    existsSync(join(BUILD, `${rel}.html`))
  );
};
let checked = 0;
const broken = [];
for (const file of htmlFiles(BUILD)) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const href = m[1];
    if (href.startsWith('//')) continue;
    checked++;
    if (!routeExists(href)) broken.push(`${file} -> ${href}`);
  }
}
ok(broken.length === 0, `Enlaces y recursos internos en HTML resuelven (${checked} comprobados, rotos: ${broken.length})`);
if (broken.length) console.log(broken.slice(0, 20).join('\n'));

const home = existsSync(join(BUILD, 'index.html')) ? readFileSync(join(BUILD, 'index.html'), 'utf8') : '';
const currentVersion = (readFileSync(resolve('src/data/project.ts'), 'utf8').match(/version: '([^']+)'/) ?? [])[1];
ok(Boolean(currentVersion), `Versión legible en src/data/project.ts (${currentVersion})`);
if (currentVersion) {
  ok(home.includes('BASILISCO') && home.includes(currentVersion), `Home contiene marca y versión ${currentVersion}`);
  ok(readFileSync(resolve('static/get-basilisco.sh'), 'utf8').includes(`BASILISCO_VERSION:-v${currentVersion}`),
    `Instalador .sh apunta a v${currentVersion}`);
  ok(readFileSync(resolve('static/get-basilisco.ps1'), 'utf8').includes(`'v${currentVersion}'`),
    `Instalador .ps1 apunta a v${currentVersion}`);
  ok(readFileSync(resolve('static/llms.txt'), 'utf8').includes(`Versión actual: ${currentVersion}`),
    `llms.txt declara ${currentVersion}`);
  ok(readFileSync(resolve('static/install.sh'), 'utf8').includes(`v${currentVersion}`), `install.sh apunta a v${currentVersion}`);
  ok(readFileSync(resolve('static/install.ps1'), 'utf8').includes(`v${currentVersion}`), `install.ps1 apunta a v${currentVersion}`);
  ok(readFileSync(resolve('src/components/basilisco/CodeWindow.tsx'), 'utf8').includes(`BASILISCO ${currentVersion}`), `CodeWindow muestra ${currentVersion}`);
}
ok(!home.includes('YOUR_APP_ID'), 'Sin claves falsas de Algolia en el HTML');

console.log(failures === 0 ? '\nVALIDACIÓN OK' : `\nVALIDACIÓN CON ${failures} FALLO(S)`);
process.exit(failures ? 1 : 0);
