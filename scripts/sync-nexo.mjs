// Genera src/data/nexo.json desde el repo nexo (fuente de verdad) y comprueba
// que la versión coincida con la curada en src/data/project.ts.
// Portado de la web anterior, con guarda anti-deriva añadida.
// Uso: node scripts/sync-nexo.mjs  (o NEXO_PATH=/ruta/a/nexo node ...)
// En CI: checkout de nexo junto al sitio y ejecutar este script antes del build.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const nexoPath = process.env.NEXO_PATH
  ? resolve(process.env.NEXO_PATH)
  : resolve(root, '..', 'nexo');

const cargoPath = join(nexoPath, 'prototipo', 'Cargo.toml');
if (!existsSync(cargoPath)) {
  console.error(`No se encontró ${cargoPath}. Define NEXO_PATH o clona nexo junto al sitio.`);
  process.exit(1);
}

const cargo = readFileSync(cargoPath, 'utf8');
const version = cargo.match(/^version\s*=\s*"([^"]+)"/m)?.[1] ?? '0.0.0';
const rustVersion = cargo.match(/^rust-version\s*=\s*"([^"]+)"/m)?.[1] ?? null;

// Extrae comandos de los match de cli.rs (nombres y alias entre comillas antes de =>).
let cli = [];
const cliPath = join(nexoPath, 'prototipo', 'src', 'cli.rs');
if (existsSync(cliPath)) {
  const src = readFileSync(cliPath, 'utf8');
  const re = /^\s*((?:"[^"]+"\s*\|\s*)*"[^"]+")\s*=>/gm;
  const seen = new Set();
  for (const m of src.matchAll(re)) {
    for (const q of m[1].matchAll(/"([^"]+)"/g)) {
      const name = q[1];
      if (!name.startsWith('-') && name !== 'version' && !seen.has(name)) {
        seen.add(name);
        cli.push(name);
      }
    }
  }
}

const data = {
  version,
  rustVersion,
  sourceUrl: 'https://github.com/alexandevs2309/nexo',
  crates: 'basilisco',
  profile: 'v0.4',
  cli,
  generatedAt: new Date().toISOString(),
};

mkdirSync(join(root, 'src', 'data'), { recursive: true });
writeFileSync(join(root, 'src', 'data', 'nexo.json'), JSON.stringify(data, null, 2) + '\n');
console.log(`nexo.json generado: version=${version} rust=${rustVersion ?? '?'} cli=${cli.length}`);

// Guarda anti-deriva: project.ts es el espejo curado que usa la web.
const projectPath = join(root, 'src', 'data', 'project.ts');
const projectSrc = readFileSync(projectPath, 'utf8');
const projectVersion = projectSrc.match(/version:\s*'([^']+)'/)?.[1] ?? null;
if (projectVersion && projectVersion !== version) {
  console.error(
    `Deriva de versión: nexo=${version} pero src/data/project.ts declara ${projectVersion}. ` +
    'Actualiza project.ts (versión, capacidades y changelog) antes de publicar.',
  );
  process.exit(1);
}
console.log('project.ts en sincronía con nexo.');
