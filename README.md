# BASILISCO — Sitio web oficial

Plataforma web oficial de **BASILISCO**, lenguaje de programación de código abierto desarrollado en
español y construido con Rust. Se publica en **`https://basilisco.lat`** mediante GitHub Pages
con dominio personalizado. Este repositorio es **independiente** del repositorio del lenguaje
(`alexandevs2309/nexo`).

> **Versión del lenguaje documentada:** 0.8.1 · **Perfil garantizado:** v0.4 · **Estado:** 0.x en desarrollo
> Todo el contenido técnico procede del inventario verificado del repositorio del lenguaje
> (`prototipo/Cargo.toml`, `src/cli.rs`, `DEVELOPMENT_STATE.md`, docs y ejemplos). Lo experimental
> se etiqueta como experimental; lo no certificado no se presenta como disponible.

## Desarrollo

```bash
npm install        # instalación limpia de dependencias
npm run typecheck  # TypeScript estricto (tsc)
npm run lint       # alias de typecheck (sin ESLint configurado: ver INFORME_VALIDACION.md)
npm run start      # servidor de desarrollo Docusaurus (solo locale es, puerto 3000)
npm run start:en   # servidor de desarrollo solo para el locale en (http://localhost:3000/en/)
npm run serve      # preview del build de producción con AMBOS locales (recomendado para probar el cambio de idioma)
npm run check      # typecheck + build de producción + validación de rutas/enlaces
```

Requisitos: Node ≥ 20.

### i18n en localhost (dev)

El sitio tiene dos locales (`es` por defecto en `/`, `en` en `/en/`). El servidor de
desarrollo de Docusaurus compila **un solo locale por proceso**, así que en `npm run start`
(es) cualquier URL `/en/*` —incluido el selector de idioma— cae en la página 404, y las
imágenes de `static/` solo se sirven en `/img/*` (no en `/en/img/*`). Es el comportamiento
esperado, no una regresión: el build de producción sí copia `static/` por locale y sirve
ambos. Para trabajar cada idioma: `npm run start` (es) o `npm run start:en` (en); para
probar el cambio de idioma tal como se verá publicado: `npm run build && npm run serve`.

No ejecutes dos servidores dev a la vez ni `npm run build` con un dev server activo: comparten
`.docusaurus/` y el estado del locale se contamina (p. ej. la home en `/` pinta el 404 en
inglés y las imágenes `/en/img/*` dan 404). Si tras integrar i18n ves 404 o imágenes rotas en
localhost, reinicia el dev server tras `npm run clear`.

## Estructura

| Ruta | Contenido |
|------|-----------|
| `docs/` | Documentación oficial versionable (Getting Started, Language Guide, Syntax Reference, Types, Stdlib, Modules, Runtime, Concurrency, FFI, CLI, Packages, Configuration, Troubleshooting) |
| `versioned_docs/version-0.8.1/` | Snapshot publicado de la documentación 0.8.1 (versión por defecto) |
| `docs/` (current) | Documentación en desarrollo (`/docs/next/`) |
| `learn/` | Itinerario de aprendizaje, 14 capítulos (cada uno: objetivo, explicación, ejemplo, salida, errores frecuentes) |
| `language/` | El lenguaje: filosofía, sintaxis española, tipos, funciones, control de flujo, colecciones, errores, módulos, concurrencia, FFI, ejecución |
| `ecosystem/` | CLI, VS Code, LSP, DAP, gestor de paquetes, registro remoto, formateador, REPL |
| `src/pages/` | Home, Playground (editor honesto sin ejecución simulada), Instalación, Estado, Ejemplos, Comunidad, Buscar |
| `src/data/project.ts` | Fuente única de verdad: versión, capacidades, plataformas, ejemplos |
| `src/components/basilisco/` | CodeWindow (resaltado BASILISCO propio), StatusBadge |
| `src/css/custom.css` + `tailwind.config.js` | Sistema de diseño: obsidiana `#090D0B`, esmeralda `#00B889`, champagne `#E9E2D1` |
| `scripts/validate.mjs` | Validación post-build (rutas, sitemap, enlaces internos) |
| `scripts/gen_search.py` | Regenera el índice de búsqueda local tras añadir páginas |
| `.github/workflows/deploy.yml` | CI: typecheck + build + validación + despliegue en GitHub Pages |

## Decisiones técnicas (resumen)

- **Docusaurus 3.10** (React 19 + TypeScript) con tres instancias de docs adicionales
  (`learn`, `language`, `ecosystem`), versionado nativo en la instancia principal y
  **búsqueda local** (sin Algolia: no hay credenciales; el índice se genera en build).
- **Tema oscuro por defecto**, selector de tema persistente de Docusaurus, `prefers-reduced-motion`
  respetado en CSS global. Idioma principal: español, con locale `en` en `/en/` y selector de
  idioma en la navbar (ver «i18n en localhost» arriba para el flujo de desarrollo).
- **Bundler webpack**: Rspack/SWC (`@docusaurus/faster`) producía SIGBUS en el entorno de build;
  la configuración desactiva explícitamente `future.faster` con justificación.
- **Playground con ejecución real**: `PUBLIC_PLAYGROUND_API` apunta a
  `https://playground.basilisco.lat` (API `playground-server/` en el VPS, sin dependencia de
  Render); el editor también ofrece ejemplos verificados y ejecución local.
- **Dominio propio**: `url: 'https://basilisco.lat'` y `baseUrl: '/'` con `static/CNAME`; el
  sitio estático se publica en GitHub Pages y los instaladores se sirven desde `basilisco.lat`.

Ver detalles en `INFORME_ARQUITECTURA.md` y resultados de pruebas en `INFORME_VALIDACION.md`.

## Despliegue

Push a `main` → el workflow `deploy.yml` ejecuta `npm ci`, typecheck, build y validación, y publica
en GitHub Pages. Sin backend: sitio 100 % estático.

## Licencia

El lenguaje BASILISCO es Apache-2.0 (ver `alexandevs2309/nexo`). El contenido de esta web debe
publicarse bajo la licencia que determine el proyecto antes de su lanzamiento público.
