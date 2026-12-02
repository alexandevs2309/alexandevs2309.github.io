---
titulo: "BASILISCO 0.8.0"
fecha: "2026-12-02"
version: "0.8.0"
tipo: "release"
estado: "publicado"
resumen: "Release 0.x enfocada en madurar la toolchain, CLI, manifiesto de proyecto, paquetes/registry y hardening operativo. Publicada en crates.io."
---
- **CLI/toolchain:** consolidación de comandos `bsk`/`basilisco` (run/check/fmt/test/build/doc/doctor, dependencias, registry, tooling).
- **Proyectos y paquetes:** manifiesto `basilisco.toml` canónico, `basilisco.lock`, flujos de dependencias locales y artefactos BPK.
- **Registry:** flujos verificados en entornos aislados/controlados; autenticidad fail-closed en flujos soportados. No se declara registry público productivo por defecto.
- **Self-update:** mecanismo best-effort con verificación Ed25519, SHA-256 y anti-downgrade semver; requiere configuración explícita.
- **Compatibilidad:** release 0.x; API Rust del crate no garantizada (Política CLI-first). Ver limitaciones en notas de release.

**Nota:** código abierto (Apache-2.0) en <https://github.com/alexandevs2309/nexo>. Publicado en crates.io como `basilisco` 0.8.0.
