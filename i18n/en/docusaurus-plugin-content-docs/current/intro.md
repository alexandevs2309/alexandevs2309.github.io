---
sidebar_position: 1
title: 'Introduction'
description: 'Welcome to the official BASILISCO documentation'
---

# Welcome to BASILISCO

**BASILISCO** is an open-source programming language in Spanish, built with Rust. It is in active development (0.x): you can already write programs, use the CLI and editor, and follow its progress with transparent stable-vs-experimental status.

## Start in 2 minutes (nothing to install)

Open the [Playground](/playground), paste this, and run it:

```bsk
mostrar "Hola desde BASILISCO"
```

Expected output:

```text
Hola desde BASILISCO
```

No account and nothing to install (if the service is asleep, the first run may take ~1 minute). Want to learn step by step? Follow the [Learn](/learn/intro) path. Prefer to install now? See [Installation](./getting-started/installation.md) below.

## What is BASILISCO

BASILISCO aims to offer a modern, clear programming experience in Spanish — not only in keywords, but also in philosophy, messages, and documentation. Underneath there is a real runtime and tooling (CLI, editor, and VM execution); technical details live in the reference and in [Project status](/status).

| Feature | Status | Details |
|---------|--------|---------|
| **Current version** | `0.8.1` | Published on crates.io and GitHub Releases |
| **Conformance profile** | `v0.4` | Bounded, verified subset (ADR-0015) |
| **Primary execution** | VM (MIR) | Default; Tree-Walk as fallback (`--motor=arbol`) |
| **Experimental backends** | Native / WASM | Limited coverage; reject FFI (BAS-7124) |
| **License** | Apache-2.0 | Open source, independent development |

## Honest project status

BASILISCO is in the **0.x (active development)** phase. This means:

### ✅ Guaranteed (v0.4 Profile)
The **v0.4 profile** defines a bounded subset of the language with expected, verified behavior. It is the verification reference, not the limit of the language. It includes:
- Basic syntax, variables, functions, control flow
- Primitive types (`entero`, `decimal`, `real`, `texto`, `logico`, `nulo`)
- Modules and basic imports
- Core CLI (`run`, `analizar`, `formatear`, `inicializar`, `probar`, `instalar`)

### ⚠️ Experimental (0.8.x line)
Features that evolve with variable coverage by area:
- Advanced types: generics, structs, enums/ADTs, traits, `coincidir`
- Concurrency: tasks and FIFO channels; next adds cooperative cancellation, a `recibir` timeout, and explicit join (in development)
- FFI: C ABI with scalars and text (no callbacks, C structs, sandbox)
- Native and WASM backends (reject FFI)
- `para cada`, `intentar`/`rescatar`, file I/O, `arreglo<T,N>`
- LSP, DAP, REPL, formatter, VS Code extension

### ❌ Not certified (Outside guarantee)
- Task cancellation/timeout (in published 0.8.1; next adds limited forms)
- FFI with callbacks, C structs, variadics, opaque pointers, raw buffers, sandbox
- Production public remote registry service (verified only in isolation)
- macOS Intel, Windows ARM64 binaries (not certified)
- Homebrew, apt, winget, scoop packages (planned, not available)

## Quick start

```bash
# Install on Linux/macOS
curl -fsSL https://alexandevs2309.github.io/get-basilisco.sh | bash

# Or with Cargo (requires Rust 1.94+)
cargo install basilisco

# Verify installation
basilisco --version
# BASILISCO 0.8.1
```

```bsk
# hola.bsk
funcion saludar(nombre: texto) -> texto {
  retornar "¡Hola, " + nombre + "!"
}
mostrar saludar("BASILISCO")
```

```bash
basilisco run hola.bsk
# ¡Hola, BASILISCO!
```

## High-level architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      BASILISCO code (.bsk)                   │
└─────────────────────────┬───────────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────────┐
│  Lexer → Parser → Semantic Analysis → HIR → MIR → VM        │
│                              │           │                  │
│                         Tree-Walk   Experimental backends   │
│                         (fallback)  Native / WASM           │
└─────────────────────────────────────────────────────────────┘
```

- **Lexer/Parser**: Lexical and syntactic analysis with error recovery
- **HIR (High-level IR)**: High-level representation with semantic validation
- **MIR (Mid-level IR)**: CFG with verifier, basic optimizations
- **VM**: MIR-based executor with step/depth limits
- **Tree-Walk**: Direct AST interpreter as a fallback
- **Native/WASM**: Experimental transpilation backends

## Next steps

- [Installation](/docs/getting-started/installation) — Platform-specific methods
- [First program](/docs/getting-started/first-program) — Your first `hola.bsk`
- [Language guide](/docs/language-guide/) — Full walkthrough
- [Playground](/playground) — Experiment in the browser
- [Project status](/status) — Full technical transparency
