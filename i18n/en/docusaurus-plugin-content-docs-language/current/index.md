---
title: 'The BASILISCO language'
description: 'Philosophy, Spanish syntax, type system, concurrency, FFI, and execution architecture of BASILISCO 0.8.1'
---

# The BASILISCO language

BASILISCO is an open-source programming language **in Spanish**, implemented in Rust, with a VM over MIR, a Tree-Walk fallback, static typing with inference, modules, task/channel-based concurrency, and FFI to C (experimental).

> **Documented version:** 0.8.1 · **Guaranteed profile:** v0.4 (bounded subset) · **Overall status:** 0.x in active development.

## Section map

| Section | Stable (v0.4) | Experimental (0.8.x) |
|---------|----------------|----------------------|
| [Philosophy](/language/philosophy/) | Spanish syntax, its own toolchain | — |
| [Spanish syntax](/language/spanish-syntax/) | Keywords, literals | Full `para cada` |
| [Type system](/language/type-system/) | Primitives and inference | Generics, ADTs, traits |
| [Variables](/language/variables/) | `sea`/`var`/`const` | — |
| [Functions](/language/functions/) | Signatures and recursion | Full closures |
| [Control flow](/language/control-flow/) | `si`, `mientras` | `coincidir`, ranges |
| [Collections](/language/collections/) | Literals and indexing | Full list API |
| [Errors](/language/error-handling/) | Diagnostics with location | `intentar`/`rescatar` |
| [Modules](/language/modules-lang/) | `usar`, `publico`, lockfile | Public remote registry |
| [Concurrency](/language/concurrency-lang/) | — | Tasks and channels |
| [FFI](/language/ffi-lang/) | — | C ABI (scalars/text) |
| [Execution](/language/execution/) | VM + Tree-Walk | Native / WASM |

## Verified canonical example

```bsk
funcion promedio(notas) {
  sea suma = 0
  sea cuenta = 0
  para cada n en notas {
    suma = suma + n
    cuenta = cuenta + 1
  }
  retornar suma / cuenta
}
mostrar promedio([8, 6, 10, 8])
```

The output is `8`. This is the main example from the previous website and is kept because it is runnable with 0.8.1 (`para cada` is experimental).
