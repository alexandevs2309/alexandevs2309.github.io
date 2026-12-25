---
title: 'BASILISCO ecosystem'
description: 'CLI, VS Code extension, LSP, DAP, package manager, registry, formatter, and REPL: the real status of each piece'
---

# BASILISCO ecosystem

Each tool shows its **verified status**. Experimental items are labeled as such; planned items are not announced as available.

| Tool | Status | Where |
|------|--------|-------|
| `basilisco`/`bsk` CLI | Stable (0.8.1 core) | [CLI](/ecosystem/cli/) |
| VS Code extension | Published 0.4.0 | [VS Code](/ecosystem/vscode/) |
| LSP | Experimental | [LSP](/ecosystem/lsp/) |
| DAP (`bas-dap`) | Experimental | [DAP](/ecosystem/dap/) |
| Package manager | Stable (local) | [Packages](/ecosystem/package-manager/) |
| Remote registry | Experimental, isolated only | [Registry](/ecosystem/remote-registry/) |
| Formatter | Stable | [Formatter](/ecosystem/formatter/) |
| REPL | Experimental | [REPL](/ecosystem/repl/) |
| In-browser playground | Available via `bsk-exec` on Render (may take a while to wake up) | [Playground](/playground) |

## Quick toolchain install

```bash
# Linux/macOS
curl -fsSL https://alexandevs2309.github.io/get-basilisco.sh | bash
# or with Cargo (Rust 1.94+)
cargo install basilisco
basilisco doctor
```

Full details, including SHA-256 and per-platform certification, in [Installation](/docs/getting-started/installation).
