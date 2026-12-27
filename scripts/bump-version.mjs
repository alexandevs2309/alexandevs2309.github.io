#!/usr/bin/env node
/**
 * Prepara la web para una nueva versión publicada de BASILISCO.
 *
 * Uso:
 *   node scripts/bump-version.mjs <version> <archivo.sha256>
 *
 * <version>: sin prefijo 'v', p. ej. 0.8.2
 * <archivo.sha256>: salida de `sha256sum` de los assets del release, una línea por asset:
 *   <sha256>  basilisco_0.8.2_amd64.deb
 *
 * No inventa hashes: si falta algún asset requerido, aborta sin escribir nada.
 * No modifica afirmaciones de garantía/certificación: las señala para revisión humana.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const [, , versionArg, shaFileArg] = process.argv;
if (!versionArg || !/^\d+\.\d+\.\d+$/.test(versionArg) || !shaFileArg) {
  console.error('Uso: node scripts/bump-version.mjs <X.Y.Z> <archivo.sha256>');
  process.exit(2);
}
const ver = versionArg;
const old = (readFileSync('src/data/project.ts', 'utf8').match(/version: '([^']+)'/) ?? [])[1];
if (!old) {
  console.error('No se pudo leer la versión actual en src/data/project.ts');
  process.exit(1);
}
if (!existsSync(shaFileArg)) {
  console.error(`No existe el archivo de hashes: ${shaFileArg}`);
  process.exit(1);
}

const hashes = new Map();
for (const line of readFileSync(shaFileArg, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^([a-fA-F0-9]{64})\s+\*?([^\s]+)$/);
  if (m) hashes.set(m[2], m[1].toLowerCase());
}
const required = [
  `basilisco-${ver}-linux-x86_64.tar.gz`,
  `basilisco_${ver}_arm64.deb`,
  `basilisco-${ver}-macos-arm64.tar.gz`,
  `basilisco-${ver}-windows-x86_64.msi`,
];
const optional = [
  `basilisco_${ver}_amd64.deb`,
  `basilisco-${ver}-macos-x64.tar.gz`,
];
const missing = required.filter((a) => !hashes.has(a));
if (missing.length) {
  console.error('Faltan hashes de assets requeridos del release:');
  for (const a of missing) console.error(`  ${a}`);
  process.exit(1);
}
const assets = [...required, ...optional.filter((a) => hashes.has(a))];
const optionalMissing = optional.filter((a) => !hashes.has(a));
if (optionalMissing.length) {
  console.warn('Aviso: assets opcionales sin hash (se dejarán como están):');
  for (const a of optionalMissing) console.warn(`  ${a}`);
}

const edits = [];
const replace = (file, fn) => {
  const before = readFileSync(file, 'utf8');
  const after = fn(before);
  if (after !== before) {
    writeFileSync(file, after);
    edits.push(file);
  }
};

for (const file of ['src/data/project.ts', 'src/data/project.en.ts']) {
  replace(file, (s) => {
    s = s.replace(`version: '${old}'`, `version: '${ver}'`);
    s = s.replace(/previousRelease: '[^']+'/, `previousRelease: '${old}'`);
    s = s.replaceAll(`releases/download/v${old}/`, `releases/download/v${ver}/`);
    s = s.replaceAll(`basilisco_${old}_`, `basilisco_${ver}_`);
    s = s.replaceAll(`basilisco-${old}-`, `basilisco-${ver}-`);
    s = s.replaceAll(`Verified with ${old}`, `Verified with ${ver}`);
    // Cada sha256 se empareja con el `url` de su MISMO bloque de objeto
    const updated = s.replace(/\{[^{}]*\}/g, (block) => {
      const m = block.match(/url: '[^']*\/([^/'"]+)'/);
      if (!m || !hashes.has(m[1])) return block;
      return block.replace(/sha256: '[a-fA-F0-9]{64}'/, `sha256: '${hashes.get(m[1])}'`);
    });
    for (const asset of assets) {
      if (hashes.has(asset) && (!updated.includes(`/${asset}'`) || !updated.includes(`sha256: '${hashes.get(asset)}'`))) {
        throw new Error(`No se pudo sincronizar sha256 de ${asset} en ${file}`);
      }
    }
    return updated;
  });
}

replace('static/get-basilisco.sh', (s) => s.replace(`BASILISCO_VERSION:-v${old}`, `BASILISCO_VERSION:-v${ver}`));
replace('static/get-basilisco.ps1', (s) => s.replace(`else { 'v${old}' }`, `else { 'v${ver}' }`));
replace('static/llms.txt', (s) => s.replace(`Versión actual: ${old}`, `Versión actual: ${ver}`));

console.log(`Preparado ${old} -> ${ver}`);
console.log(`Archivos modificados (${edits.length}):`);
for (const f of edits) console.log(`  ${f}`);
console.log('\nRevisión humana obligatoria antes de publicar:');
console.log("  - Capacidades con 'Fuera de garantía en ...' / 'Outside guarantee in ...' en project*.ts");
console.log('  - Notas de estado de capacidades y novedades/docs versionadas');
console.log('  - Binario bsk del Playground en el VPS y hashes de la release');
