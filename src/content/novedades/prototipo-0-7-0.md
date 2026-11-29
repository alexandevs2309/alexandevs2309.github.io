---
titulo: "BASILISCO 0.7.0"
fecha: "2026-11-27"
version: "0.7.0"
tipo: "release"
estado: "publicado"
resumen: "Prototipo 0.7.0 con tipos avanzados, genéricos y monomorfización, structs/enums/traits y pattern matching, concurrencia con tareas y canales, FFI/ABI C, paquetes con registro remoto y tooling (LSP, DAP, REPL). Fases 00–13 cerradas y Fase 14 (auditoría integral) realizada."
---
- **Lenguaje:** genéricos de usuario + monomorfización; structs, enums/ADTs, traits y `coincidir` (pattern matching); funciones de primera clase, cierres y lambdas.
- **Ejecución:** VM (MIR) por defecto con verificadores y optimizador; Tree-Walk de respaldo (`--motor=arbol`).
- **Plataforma:** concurrencia con tareas y canales FIFO; FFI/ABI C (subconjunto) verificado; stdlib con matriz de paridad.
- **Ecosistema:** paquetes BPK firmados (Ed25519/SHA-256) y registro remoto; CLI con `lsp`, `dap`, REPL y formateador; extensión VS Code.
- **Estado:** Fases 00–13 APROBADAS/CLOSED con autorización humana; Fase 14 (auditoría integral y estabilización) completada técnicamente, a la espera de cierre formal.

**Nota:** código abierto (Apache-2.0) en <https://github.com/alexandevs2309/nexo>.