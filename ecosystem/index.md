---
title: 'Ecosistema BASILISCO'
description: 'CLI, extensión de VS Code, LSP, DAP, gestor de paquetes, registro, formateador y REPL: estado real de cada pieza'
---

# Ecosistema BASILISCO

Cada herramienta muestra su **estado verificado**. Lo experimental se etiqueta como tal; lo planificado no se anuncia como disponible.

| Herramienta | Estado | Dónde |
|-------------|--------|-------|
| CLI `basilisco`/`bsk` | Estable (núcleo 0.8.1) | [CLI](/ecosystem/cli/) |
| Extensión VS Code | Publicada 0.4.0 | [VS Code](/ecosystem/vscode/) |
| LSP | Experimental | [LSP](/ecosystem/lsp/) |
| DAP (`bas-dap`) | Experimental | [DAP](/ecosystem/dap/) |
| Gestor de paquetes | Estable (local) | [Paquetes](/ecosystem/package-manager/) |
| Registro remoto | Experimental, solo aislado | [Registro](/ecosystem/remote-registry/) |
| Formateador | Estable | [Formatter](/ecosystem/formatter/) |
| REPL | Experimental | [REPL](/ecosystem/repl/) |
| Playground en navegador | Disponible vía `bsk-exec` en Render (puede tardar al despertar) | [Playground](/playground) |

## Instalación rápida del toolchain

```bash
# Linux/macOS
curl -fsSL https://alexandevs2309.github.io/get-basilisco.sh | bash
# o con Cargo (Rust 1.94+)
cargo install basilisco
basilisco doctor
```

Detalle completo, con SHA-256 y certificación por plataforma, en [Instalación](/docs/getting-started/installation).
