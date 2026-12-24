---
title: 'Philosophy'
description: 'Why BASILISCO exists and which design decisions define it'
---

# Philosophy

BASILISCO was born from a simple idea: to program with the same naturalness in Spanish with which the problem is thought. Syntax, messages, documentation, and learning speak the author's language. Behind it lies classic language engineering: lexer, parser, HIR/MIR with verifiers, VM, and Tree-Walk.

:::success Stable — v0.4 profile
- Spanish syntax as first-class, not as a translation
- Scoped and verifiable v0.4 profile (ADR-0015)
- Own toolchain: CLI, LSP, DAP, REPL, formatter
:::

:::caution Experimental — 0.8.x line
- Generics, ADTs/traits, and pattern matching
- Native and WASM backends
- Full FFI and concurrency
:::

## Example

```bsk
funcion saludar(nombre) { retornar "Hola, " + nombre }
mostrar saludar("BASILISCO")
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
