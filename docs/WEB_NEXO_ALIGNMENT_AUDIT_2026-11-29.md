# Auditoría de alineación: web oficial vs estado actual de nexo

- **Fecha**: 2026-11-29
- **Alcance**: auditoría de solo lectura (análisis). Este documento no ejecuta cambios de producto ni publica releases.
- **Web auditada**: `https://github.com/alexandevs2309/alexandevs2309.github.io.git` (clon read-only inspeccionado en `/tmp/bsk-web-inspect`).
- **Fuente nexo comparada**: `/home/auron/Escritorio/nexo-base-ultra-completa-0.2/nexo-base-ultra-completa-0.2` (`main @ 54c34e2`, worktree sucio, línea 0.8.0 en preparación).
- **Evidencia nexo clave**: `prototipo/Cargo.toml` (`version = 0.8.0`, `rust-version = 1.94`), `prototipo/README.md`, `prototipo/src/cli.rs` (`ayuda()`), reportes `docs/reports/BASILISCO_0_8_0_*`.

## Resumen ejecutivo

La web **no se alimenta automáticamente de nexo**. Es un sitio Astro estático cuyo contenido vive dentro del propio repo web; el deploy de GitHub Pages (`.github/workflows/deploy.yml`) solo ejecuta `npm ci && npm run build` y publica `dist` en push a `main`. No hay scripts/workflows que clonen o consuman `alexandevs2309/nexo`.

Consecuencia: aunque nexo avance, la web no cambia hasta que alguien actualice su contenido y lo publique. Además, los avances actuales de 0.8.0 están en el worktree local de nexo, no en un release/publicación autorizada.

## Hallazgos críticos

| Severidad | Hallazgo | Evidencia web | Realidad / evidencia nexo | Acción recomendada |
|---|---|---|---|---|
| Crítica | La web afirma que el código fuente del intérprete no está disponible públicamente. | `src/pages/docs/instalacion.astro`, `src/pages/cli.astro`, `src/pages/ecosistema.astro`, `src/pages/acerca.astro`, `src/pages/descargar.astro`, `src/pages/docs/faq.astro` | Nexo es público: `https://github.com/alexandevs2309/nexo.git`. El README de nexo documenta clone/cargo install. | Corregir el claim. Indicar repo público, instalación desde fuente y crates.io según versión publicada. No anunciar binarios instaladores sin evidencia. |
| Crítica | Versión/estado anclado a `Prototipo 0.6.0 / Perfil v0.4`. | 82 coincidencias en `src/`, `docs/`, `content/`, `search-index.json.ts`, layout/componentes. | Nexo: `0.7.0` publicada en crates.io; `0.8.0` en preparación en worktree (no publicada). Perfil v0.4 sigue existiendo como concepto de gobernanza en nexo, pero no debe presentarse como estado actual 0.6.0. | Definir mensaje de versión autorizado. Opción conservadora: “0.7.0 publicada; 0.8.0 en preparación”. Desacoplar Perfil v0.4 del framing 0.6.0. |
| Alta | CLI incompleta/desalineada. | `src/pages/cli.astro`, `src/pages/docs/cli-y-herramientas.astro`, `src/pages/search-index.json.ts` | CLI 0.8.0 incluye: `new/init/build/run/test/check/fmt/doc/add/remove/update/install/paquetes/publish/registry/login/logout/whoami/search/info/instalar-remoto/doctor/self-update/lsp/dap/depurar/repl/demo`, `--motor=vm|arbol`, alias y extensiones `.bsk/.nexo` (`.nx` rechazada). | Actualizar referencia CLI. Marcar madurez: registry remoto no productivo por defecto, self-update best-effort, etc. |
| Alta | Instalación/descarga desactualizada. | `src/pages/descargar.astro`, `src/pages/docs/instalacion.astro` | Fuente pública disponible; `cargo install basilisco` para versión publicada; 0.8.0 no publicada. Certificación inicial documentada: Linux x86_64; otras plataformas no certificadas. | Reescribir con rutas reales verificables. Evitar “Próximamente” genérico donde ya hay ruta pública. |
| Alta | Paquetes/registry incompleto. | `src/pages/docs/proyectos-y-paquetes.astro`, `src/pages/ecosistema.astro` | Existen comandos registry/publish/login/logout/whoami/search/info, BPK, lock, hash/firma en flujos soportados. Registry remoto verificado en aislamiento; no servicio público productivo por defecto. | Documentar capacidades reales con la advertencia de no-productivo/aislado. |
| Media | Ejecución/motores demasiado conservadora. | `src/pages/docs/ejecucion-y-motores.astro` | CLI expone `--motor=vm|arbol` (default vm); hay gates HIR/MIR en código público. | Matizar: motor seleccionable y pipeline verificables en repo público; no afirmar paridad/certificación no probada. |
| Media | Novedades/roadmap congelados. | `src/content/novedades/*`, `src/pages/novedades.astro`, `src/pages/roadmap.astro` | Falta reflejar 0.7.0 publicada y 0.8.0 en preparación, con cuidado de no presentar 0.8.0 como publicada. | Agregar entradas solo con evidencia publicable. |
| Media | Search index obsoleto. | `src/pages/search-index.json.ts` | Indexa 0.6.0 y claims antiguos. | Regenerar tras actualizar contenido. |

## Matriz por área

| Área | Archivos principales | Estado | Observación |
|---|---|---|---|
| Layout/global | `src/layouts/Base.astro` | Desactualizado | Banner/footer fijan 0.6.0/v0.4. |
| Componentes docs | `src/components/docs/VersionNotice.astro`, `DocsShell.astro` | Desactualizado | Hardcode de versión/perfil. |
| Home | `src/pages/index.astro` | Desactualizado | Hero/KPIs/promesas de versión. |
| Estado/Roadmap/Versiones | `src/pages/estado.astro`, `roadmap.astro`, `versiones.astro` | Desactualizado | Falta línea 0.7.0/0.8.0-prep. |
| Descargas/Instalación | `src/pages/descargar.astro`, `docs/instalacion.astro` | Crítico | Claim de fuente no pública; falta crates.io/fuente pública. |
| CLI | `src/pages/cli.astro`, `docs/cli-y-herramientas.astro` | Desactualizado | Subconjunto antiguo de comandos. |
| Ecosistema | `src/pages/ecosistema.astro` | Desactualizado | Omite capacidades reales y repite claim no público. |
| Proyectos/paquetes | `src/pages/docs/proyectos-y-paquetes.astro` | Parcial | Falta superficie registry/publish y matices. |
| Ejecución/motores | `src/pages/docs/ejecucion-y-motores.astro` | Parcial | Puede ser más preciso sin sobreafirmar. |
| FAQ/Intro/Guía | `docs/faq.astro`, `docs/introduccion.astro`, `docs/guia-de-inicio.astro` | Desactualizado | Repiten versión/fuente no pública. |
| Novedades/contenido | `src/content/novedades/*`, `src/content/glosario/*` | Desactualizado | Anclado a 0.6.0. |
| Búsqueda | `src/pages/search-index.json.ts` | Desactualizado | Contenido indexado viejo. |
| Docs internos web | `docs/PRODUCT_CONTENT_AUDIT.md`, `docs/WEB_BASELINE.md` | Histórico | Útiles como baseline anterior; no como estado actual. |

## Estado real de nexo que debe respetarse (no sobreprometer)

- **crates.io**: `0.7.0` publicada; `0.8.0` no publicada. Dry-run de package/publish 0.8.0 pasó en copia limpia, pero publicación bloqueada por autorización humana.
- **Código fuente**: público en GitHub.
- **CLI 0.8.0**: gestión de proyectos, build, fmt/check, doc, add/remove/update/install, paquetes, publish/registry/login/logout/whoami/search/info, instalar-remoto, doctor, self-update, lsp/dap/depurar/repl/demo.
- **Registry remoto productivo**: no evidenciado/no implementado como servicio público productivo; verificado en aislamiento.
- **Self-update**: best-effort (SHA/firma/anti-downgrade/lock/rutas). Requiere configuración explícita. No garantiza recuperación ante interrupción/corte.
- **Plataformas**: certificación inicial documentada Linux x86_64; Windows/macOS/ARM64 no certificadas. MSRV declarada `1.94`, no certificada por matriz.
- **Perfil v0.4**: sigue siendo concepto de gobernanza en nexo; no eliminarlo sin alinear con docs de gobernanza.

## Plan recomendado

1. **Decisión humana**: elegir mensaje público de versión (conservador: 0.7.0 publicada + 0.8.0 en preparación; o solo publicado).
2. **Actualizar web en rama**: centralizar versión/estado en datos; corregir páginas críticas; actualizar CLI/paquetes/estado/roadmap/novedades/search index.
3. **Validar**: `npm ci && npm run build` en repo web; revisar enlaces y claims.
4. **Publicar con autorización explícita**: commit/push en `alexandevs2309.github.io` (dispara deploy). Para anunciar 0.8.0 como release, primero necesita release/publicación autorizada en nexo.

## Limitaciones de esta auditoría

- No se modificó el contenido del sitio, solo se generó este documento.
- No se ejecutó build del sitio web.
- No se verificó el estado desplegado en producción de GitHub Pages; se auditó el contenido fuente del repo web.
- La comparación usa el estado local observable de nexo; los avances 0.8.0 no están publicados.
