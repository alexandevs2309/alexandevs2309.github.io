# Informe de arquitectura — BASILISCO Official Web

**Fecha:** 2026-12-10 · **Alcance:** sitio web oficial nuevo (repo independiente). No se modificó
el lenguaje BASILISCO ni la web anterior (`alexandevs2309.github.io` / Astro).

## 1. Base de evidencia (investigación previa)

Inventario verificado del repositorio `alexandevs2309/nexo` (implementación en `prototipo/`, Rust):

- Versión **0.8.1** (`prototipo/Cargo.toml`), crate `basilisco` en crates.io, MSRV Rust 1.94, licencia Apache-2.0.
- Perfil de conformidad **v0.4** (ADR-0015): subconjunto acotado garantizado; resto de la línea 0.8.x experimental.
- Motores: **VM (MIR)** por defecto, **Tree-Walk** con `--motor=arbol`; backends nativo/WASM experimentales que rechazan FFI (BAS-7124).
- CLI `basilisco`/`bsk` con 30+ comandos verificados en `prototipo/src/cli.rs`; extensiones `.bsk` (canónica), `.nexo` (legada), `.nx` (rechazada, exit 2).
- Concurrencia (tareas + canales FIFO, fase 10) y FFI ABI C escalar/texto (fase 11, errores E1070–E1082): experimentales, con limitaciones documentadas.
- Extensión VS Code `alexandevs.basilisco`: publicada **0.4.0** en Marketplace (verificado vía API; el repo trae 0.4.0).
- Instalación: Linux x86_64 `.deb` certificado (smoke test); Linux ARM64, macOS ARM64 y Windows x64 como CI builds sin certificar (macOS/Windows sin firmar); macOS Intel y Windows ARM64 no disponibles; Homebrew/apt/winget/Scoop planificados.

Cada afirmación publicada en la web procede de esa evidencia. Las capacidades se clasifican en tres
estados (`estable`, `experimental`, `no-certificado`) renderizados con distintivos visuales.

## 2. Stack implementado

| Pieza | Elección | Nota |
|-------|----------|------|
| Framework | Docusaurus 3.10.2 + React 19 + TypeScript estricto | `npm run typecheck` en CI |
| Documentación | MDX, 4 instancias (docs versionadas + learn + language + ecosystem) | Sidebar/TOC/paginación/breadcrumbs nativos tematizados |
| Estilos | Tailwind CSS 3 + CSS Modules vía Docusaurus + tokens propios | `tailwind.config.js`, `src/css/custom.css` |
| Animación | Framer Motion (solo hero de Home) | Respeto a `prefers-reduced-motion` en CSS |
| Iconos | Lucide React | |
| Resaltado | Prism (docs, tema GitHub/Dracula + `rust/toml/bash/json/yaml`) y highlighter propio BASILISCO en componentes | Shiki no se integró: Prism es el resaltador nativo de Docusaurus y evita configuración extra de webpack; queda como mejora futura |
| Búsqueda | **Local** (`/search`, índice `searchIndex.ts` generado por `scripts/gen_search.py`) | Sin Algolia: no existen credenciales del proyecto; no se simulan |
| SEO | Metadata + Open Graph/Twitter Cards por config, JSON-LD no añadido, sitemap automático (199 URLs), `robots.txt`, canonical vía `url`+`baseUrl` | Imagen OG propia en SVG |
| Despliegue | GitHub Pages vía Actions (`.github/workflows/deploy.yml`), 100 % estático | `baseUrl: '/'` (sitio de usuario) |

**Bundler:** se usa webpack y Rspack queda desactivado explícitamente (`future.faster.* = false`)
porque `@docusaurus/faster`/SWC crasheaba con SIGBUS en el entorno de construcción (los scripts de
postinstalación de `@swc/core` estaban bloqueados). Decisión documentada en `docusaurus.config.ts`;
revisable cuando el entorno CI lo tolere.

## 3. Sistema de diseño

- Tokens centralizados: obsidiana `#090D0B`, superficie `#101713`/`#151E19`, esmeralda
  `#00B889`/`#087F60`, champagne `#E9E2D1`, muted `#9AA69F`, borde `#26352D`; variantes claras
  equivalentes para el tema light.
- Tipografía: Fraunces (editorial), Inter (UI), JetBrains Mono (código), cargadas con `preconnect`.
- Componentes propios en `src/components/basilisco/`: `CodeWindow` (ventana con dots, números de
  línea, resaltado BASILISCO y bloque de salida) y `StatusBadge`. El resto (navbar, footer,
  sidebar, TOC) es Docusaurus tematizado con los tokens, no el aspecto por defecto.
- Identidad gráfica: símbolo hexagonal con «B» (`static/img/logo.svg`, `favicon.svg`,
  `og-basilisco.svg`), sin imágenes de stock ni mascota.

## 4. Mapa de páginas (200 HTML en build)

- **Home** (`/`): hero con marca, versión 0.8.1 y estado 0.x, ejemplo canónico `promedio.bsk`
  (salida `8`, verificado), comando de instalación copiable, paneles de estado honesto,
  diagrama de arquitectura (Lexer→Parser→Semántico→HIR→MIR→VM + Tree-Walk/backends) y rutas a
  Aprender/Documentación/Ecosistema/Playground.
- **Documentación versionada** (`/docs/` = 0.8.1 publicada, `/docs/next/` = desarrollo): Getting
  Started, Language Guide (10 temas), Syntax Reference (7), Types (8), Standard Library (6),
  Modules (4), Runtime (5), Concurrency (4), FFI (3), CLI & Tools (4), Package Management (3),
  Configuration (3), Troubleshooting (3).
- **Learn** (`/learn/`): intro + 14 capítulos con objetivo, explicación, ejemplo ejecutable,
  salida esperada, errores frecuentes y estado por capítulo.
- **Language** (`/language/`): índice con tabla estable/experimental + 12 secciones de diseño.
- **Ecosystem** (`/ecosystem/`): CLI, VS Code, LSP, DAP, paquetes, registro, formateador, REPL y
  resto de herramientas, cada una con estado verificado.
- **Playground** (`/playground/`): editor editable con resaltado, números de línea, 5 ejemplos,
  copiar/restablecer. **No ejecuta código**: no hay runtime web desplegado (el backend WASM es
  experimental y la web anterior dejaba el playground «próximamente» sin API). En su lugar se
  muestran la salida verificada de cada ejemplo y los pasos locales exactos. Documentado en la
  propia página (conclusión de la investigación WASM).
- **Install** (`/install/`): métodos por plataforma con SHA-256, comandos exactos, estado de
  certificación y sección explícita de métodos planificados.
- **Status** (`/status/`): transparencia completa (versión, perfil, capacidades por estado,
  fases 00–15, plataformas, enlaces públicos).
- **Examples** (`/examples/`): 8 ejemplos reales con salida y distintivo de estado.
- **Community** (`/community/`): solo canales reales (GitHub, issues, licencia). Se declara que
  no existe CODE_OF_CONDUCT localizado ni canales adicionales en 0.8.1.
- **Search** (`/search/`): búsqueda local sin telemetría sobre 122 entradas indexadas.
- **404** nativa tematizada.

## 5. Datos centralizados

`src/data/project.ts` concentra versión, URLs, capacidades, builds por plataforma (con SHA-256),
ejemplos del playground y fases. Las páginas consumen esa fuente; el contenido documental en MDX
repite los datos esenciales de forma legible para humanos.

## 6. Gobernanza respetada

Sin modificaciones al lenguaje, sin commits/pushes (el repo de la nueva web no se ha publicado),
sin borrar la web anterior, sin publicar secretos ni informes privados, y sin afirmar métricas no
medidas (rendimiento, Lighthouse) ni funcionalidades no verificadas.
