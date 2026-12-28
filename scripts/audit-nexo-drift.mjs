#!/usr/bin/env node
/**
 * Guarda anti-desfase contra el último release de alexandevs2309/nexo.
 *
 * Comprueba que PROJECT.version y los SHA-256 de PLATFORM_BUILDS en
 * src/data/project.ts y src/data/project.en.ts coincidan exactamente con la
 * versión y TODOS los assets .sha256 publicados en el release más reciente.
 * Falla con detalle si falta un asset, sobra uno o un hash no coincide.
 *
 * Uso: node scripts/audit-nexo-drift.mjs  (o npm run check:drift)
 * En CI: GITHUB_TOKEN opcional para evitar límites de la API pública.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const REPO = 'alexandevs2309/nexo';
const FILES = ['src/data/project.ts', 'src/data/project.en.ts'];

const headers = {
  'User-Agent': 'basilisco-web-drift-audit',
  Accept: 'application/vnd.github+json',
};
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function fetchText(url, tries = 2) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status} al consultar ${url}`);
      return await res.text();
    } catch (err) {
      lastErr = err;
      if (i + 1 < tries) await new Promise((r) => setTimeout(r, 1000));
    }
  }
  throw lastErr;
}

function readCurated(file) {
  const src = readFileSync(resolve(root, file), 'utf8');
  const version = src.match(/version:\s*'([^']+)'/)?.[1] ?? null;
  const builds = new Map();
  for (const m of src.matchAll(/\{[^{}]*\}/g)) {
    const block = m[0];
    const sha = block.match(/sha256:\s*'([a-fA-F0-9]{64})'/)?.[1];
    const url = block.match(/url:\s*'([^']+)'/)?.[1];
    const asset = url?.match(/\/([^/'"]+)$/)?.[1];
    if (sha && asset) {
      if (builds.has(asset)) throw new Error(`${file}: asset duplicado ${asset}`);
      builds.set(asset, sha.toLowerCase());
    }
  }
  return { version, builds };
}

async function main() {
  const release = JSON.parse(await fetchText(`https://api.github.com/repos/${REPO}/releases/latest`));
  const tag = release.tag_name;
  const version = tag.replace(/^v/, '');
  const shaAssets = (release.assets ?? []).filter((a) => a.name.endsWith('.sha256'));
  if (!shaAssets.length || !/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`Release ${REPO}@${tag} sin versión válida ni archivos .sha256`);
  }

  const official = new Map();
  for (const asset of shaAssets) {
    const text = await fetchText(asset.browser_download_url);
    const sha = text.match(/^([a-fA-F0-9]{64})/m)?.[1];
    if (!sha) throw new Error(`No se pudo leer el SHA-256 de ${asset.name}`);
    official.set(asset.name.replace(/\.sha256$/, ''), sha.toLowerCase());
  }

  const problems = [];
  for (const file of FILES) {
    const { version: curatedVersion, builds } = readCurated(file);
    if (curatedVersion !== version) {
      problems.push(`${file}: declara ${curatedVersion}, el último release es ${tag}`);
    }
    for (const name of [...official.keys()].sort()) {
      if (!builds.has(name)) problems.push(`${file}: falta el asset ${name}`);
      else if (builds.get(name) !== official.get(name)) {
        problems.push(`${file}: sha256 de ${name} = ${builds.get(name)} (esperado ${official.get(name)})`);
      }
    }
    for (const name of [...builds.keys()].sort()) {
      if (!official.has(name)) problems.push(`${file}: asset no publicado en ${tag}: ${name}`);
    }
  }

  if (problems.length) {
    console.error(`DERIVA DETECTADA contra ${REPO}@${tag}:`);
    for (const p of problems) console.error(`  - ${p}`);
    console.error('Actualiza project.ts / project.en.ts con los hashes del release antes de publicar.');
    process.exit(1);
  }
  console.log(`OK: versión ${version} y ${official.size}/${official.size} assets coinciden en ES y EN (${REPO}@${tag}).`);
}

main().catch((err) => {
  console.error(`No se pudo auditar ${REPO}: ${err.message}`);
  process.exit(1);
});
