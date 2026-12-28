# Checklist de actualización (nueva versión de BASILISCO)

La web **no se actualiza sola** al publicar un release en `alexandevs2309/nexo`.
Cada push a `main` dispara la CI (`.github/workflows/deploy.yml`: `check:drift` +
`typecheck` + `build` + `validate`) y publica en `basilisco.lat` en ~2 minutos.

`check:drift` (`scripts/audit-nexo-drift.mjs`) compara `PROJECT.version` y todos los
SHA-256 de `PLATFORM_BUILDS` (ES y EN) contra el último release de `nexo` y **falla el
build** si falta un asset, sobra uno o un hash no coincide. También puede ejecutarse
en local con `npm run check:drift`.

## 1. Publicar primero el release en `nexo`

- Release en https://github.com/alexandevs2309/nexo/releases con binarios y `.sha256`.
- Confirmar versión, fecha y cambios reales (no inventar capacidades).

## 2. Repo web (`alexandevs2309/alexandevs2309.github.io`)

| Archivo | Qué actualizar |
| --- | --- |
| `src/data/project.ts` y `src/data/project.en.ts` | `version`, `previousRelease`, `PLATFORM_BUILDS` (URLs y SHA-256), textos de versión |
| `static/get-basilisco.sh` y `static/get-basilisco.ps1` | `VERSION` por defecto (si cambia el patrón de assets, revisar el nombre) |
| `docs/` e `i18n/` (ES y EN) | Comandos de instalación y menciones a la versión |
| `versioned_docs/version-X.Y.Z/` + `versions.json` | Nueva versión documentada con `npm run docusaurus docs:version X.Y.Z`; ajustar `lastVersion` / `includeCurrentVersion` en `docusaurus.config.ts` |
| `scripts/validate.mjs` | Solo `REQUIRED_ROUTES` si cambian rutas versionadas; la versión se comprueba automáticamente contra `src/data/project.ts` |
| `static/llms.txt` | Versión, enlaces y notas de precisión |
| `src/pages/index.tsx` | JSON-LD `SoftwareApplication` → `softwareVersion` (usa `PROJECT.version`, ya se sincroniza solo) |

Bump automatizado (sin inventar hashes: exige el `.sha256` del release y aborta si falta algún asset):

```bash
# Descargar los .sha256 del release X.Y.Z y concatenarlos en hashes.sha256
node scripts/bump-version.mjs X.Y.Z hashes.sha256
```

Después revisa **a mano** las afirmaciones de garantía/certificación en `src/data/project*.ts`
(p. ej. «Fuera de garantía en …» / «Outside guarantee in …»), las notas de estado de
capacidades, las docs versionadas y los cambios reales del release antes de subir.

Comprobación local antes de subir:

```bash
npm ci
npm run typecheck
PUBLIC_PLAYGROUND_API=https://playground.basilisco.lat npm run build
npm run validate
```

## 3. Playground en el VPS (`162.35.187.40`, si cambia el binario `bsk`)

```bash
ssh -i ~/.ssh/auron_vps_ed25519 root@162.35.187.40
# Subir el nuevo binario a /opt/bsk-exec/bsk y verificar su SHA-256 contra el release
cd /opt/bsk-exec && docker build -t bsk-exec:X.Y.Z .
docker stop bsk-exec && docker rm bsk-exec
# Recrear con las mismas flags de seguridad y límites del contenedor actual
# (consultar `docker inspect bsk-exec` antes de recrear: read-only, cap-drop, tmpfs, memoria, cpus, pids)
curl -sS https://playground.basilisco.lat/health
curl -sS -X POST https://playground.basilisco.lat/ejecutar \
  -H 'Content-Type: application/json' \
  -d '{"codigo":"mostrar 2"}'
```

No tocar la config de Nginx ni el contenedor de AURON.

## 4. Tras publicar

- Verificar `https://basilisco.lat/`, `/install/`, `/playground` y `site:basilisco.lat`.
- En Search Console: *Inspeccionar una URL* → `/` → **Solicitar indexación** (y revisar `sitemap.xml`).
- Conservar el TXT `google-site-verification` en Namecheap y los certificados (certbot.timer y GitHub Pages renuevan solos).
