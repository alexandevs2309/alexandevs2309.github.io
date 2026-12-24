# Informe de validación — BASILISCO Official Web

**Fecha:** 2026-12-10 · **Comando integral:** `npm run check`
(typecheck + build de producción + `scripts/validate.mjs`)

## Resultados ejecutados

| # | Prueba | Resultado |
|---|--------|-----------|
| 1 | Instalación limpia de dependencias | ✅ `npm install` completado (1349 paquetes auditados); el workflow usa `npm ci` |
| 2 | TypeScript estricto | ✅ `npm run typecheck` (tsc) sin errores |
| 3 | Linter | ⚠️ No hay ESLint configurado en el repo; `npm run lint` = typecheck. Pendiente de decidir herramienta (ver limitaciones) |
| 4 | Build de producción | ✅ `npm run build` → «Generated static files» (200 HTML, 9,2 MB) con webpack |
| 5 | Validación de rutas | ✅ `scripts/validate.mjs`: 18 rutas clave presentes, incl. `/docs/` (0.8.1) y `/docs/next/` |
| 6 | Enlaces internos | ✅ 10 139 hrefs internos comprobados en el HTML generado — **0 rotos** (además, `onBrokenLinks: 'throw'` en build) |
| 7 | Sitemap / robots | ✅ 199 URLs en `sitemap.xml` con dominio canónico; `robots.txt` presente |
| 8 | Enlaces externos clave | ✅ HTTP 200: repo del lenguaje, releases y VS Marketplace. crates.io devolvió 403 a curl (anti-bot; verificar en navegador) |
| 9 | Búsqueda | ✅ Página `/search` con índice local de 122 entradas; filtrado por términos sin acentos, en cliente |
| 10 | Selector de idioma | ✅ No se muestra: solo existe locale `es` (decisión deliberada para no enlazar traducciones inexistentes). Arquitectura i18n lista (`write-translations`) |
| 11 | Selector de versiones | ✅ Versionado real Docusaurus: snapshot **0.8.1** en `/docs/`, desarrollo en `/docs/next/`, dropdown en navbar. Aplica a la instancia `docs`; `learn`/`language`/`ecosystem` aún no se versionan |
| 12 | Navegación documental | ✅ Sidebar, TOC, anterior/siguiente, breadcrumbs y copiar código (nativos Docusaurus tematizados) presentes en las 4 instancias |
| 13 | Prueba de carga (smoke HTTP) | ✅ Servido `build/` con servidor estático local: 200 en `/`, `/playground/`, `/install/`, `/status/`, `/examples/`, `/community/`, `/search/`, `/docs/intro/`, `/docs/next/intro/`, `/learn/intro/`, `/language/`, `/ecosystem/`, `/robots.txt` |
| 14 | Versionado + Playground | ✅ Playground: editor editable con resaltado, copiar/restablecer y aviso honesto de no-ejecución; sin salidas simuladas |
| 15 | GitHub Pages | ⚠️ Workflow creado y build local con `baseUrl: '/'` apto para el sitio de usuario `alexandevs2309.github.io`; el despliegue real está **pendiente de autorización** (sin push) |

## No ejecutado / pendiente (declarado, no oculto)

- **Lighthouse (Performance/Accessibility/Best Practices/SEO):** no medido en este entorno (sin
  navegador headless disponible). Los objetivos 90+/95+ de la misión quedan como **pendientes de
  medición**, no como resultados afirmados.
- **Pruebas responsive y de accesibilidad en dispositivos/navegadores reales:** diseño con grid
  responsive, tema claro/oscuro persistente, foco visible y `prefers-reduced-motion`; falta
  pasada manual con teclado/lector de pantalla y viewports reales.
- **ESLint/Prettier:** no integrados; solo TypeScript estricto.
- **Shiki:** no integrado (se usa Prism + highlighter propio); mejora futura compatible.
- **Validación de ejemplos contra el binario 0.8.1:** los ejemplos proceden de la documentación y
  ejemplos reales del repo del lenguaje (p. ej. `promedio.bsk`, `tutorial_inicio.bsk`); no se
  ejecutaron con un binario local en este entorno (sin toolchain Rust/BASILISCO instalado aquí).
  Recomendado: ejecutar la batería de ejemplos en CI con `basilisco run` antes del lanzamiento.
- **Índice de búsqueda:** debe regenerarse con `npm run gen-search` tras añadir páginas.

## Problemas encontrados durante la validación (y correcciones)

1. **SIGBUS con Rspack/SWC** (`@docusaurus/faster`): desactivado explícitamente
   (`future.faster.* = false`) y build con webpack.
2. **Prefijos numéricos de capítulo:** Docusaurus elimina `01-`…`14-` de slugs/IDs; se corrigieron
   sidebar, enlaces Markdown, footer e índice de búsqueda.
3. **Rutas `/index` y `/docs/category/*` rotas**: corregidas a las rutas reales servidas;
   verificado con 0 rotos sobre 10 139 enlaces.
4. **Algolia/Locale falsos eliminados**: sin credenciales ni traducciones, no se muestran.
5. **Editor del Playground**: alineación del textarea transparente con el resaltado corregida.

## Conclusión

El sitio **compila, tipa, valida rutas/enlaces y se sirve correctamente** en local. Está listo
para revisión y despliegue en un repo independiente; la publicación en GitHub Pages y la medida
de Lighthouse quedan como pasos posteriores que requieren autorización/entorno explícitos.
