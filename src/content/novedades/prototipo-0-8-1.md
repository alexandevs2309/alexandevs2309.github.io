---
titulo: "BASILISCO 0.8.1"
fecha: "2026-12-04"
version: "0.8.1"
tipo: "release"
estado: "publicado"
resumen: "Release de parche de la línea 0.8.x: corrige timeout en http_servir con WebSocket y añade json_intentar_parsear. Binarios disponibles en GitHub Releases."
---
- **Corrección:** `http_servir` maneja correctamente el timeout cuando se usa con WebSocket.
- **Stdlib/JSON:** se añade `json_intentar_parsear`.
- **Binarios (GitHub Releases):** Linux x86_64 (verificado) y Linux ARM64 (`.deb`/`.tar.gz`), Windows x64 (MSI, build CI), macOS Apple Silicon (`.tar.gz`, build CI). Checksums SHA256 publicados.
- **Compatibilidad:** release 0.x; API Rust del crate no garantizada (Política CLI-first).

**Nota:** código abierto (Apache-2.0) en <https://github.com/alexandevs2309/nexo>. Publicado en crates.io como `basilisco` 0.8.1.
