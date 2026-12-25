---
title: 'The BASILISCO language'
description: 'Philosophy, Spanish syntax, type system, concurrency, FFI, and execution architecture of BASILISCO 0.8.1'
---

# The BASILISCO language

BASILISCO is an open-source programming language **in Spanish**: you write `funcion`, `sea`, `si`, `mientras`, and `mostrar`, and the program does what you read. This section describes the language piece by piece (syntax, types, variables, functions…); the technical execution map is in [Execution](/language/execution/).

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
  sea i = 0
  mientras i < longitud(notas) {
    suma = suma + notas[i]
    cuenta = cuenta + 1
    i = i + 1
  }
  retornar suma / cuenta
}
mostrar promedio([8, 6, 10, 8])
```

The output is `8` (verified on 0.8.1). It only uses stable v0.4-profile constructs: `mientras`, indexing, and `longitud`.
