---
sidebar_position: 1
title: 'Introduction'
description: 'Overview of the BASILISCO language guide'
---

# Language guide

This guide covers the main features of BASILISCO organized by topic. Each section explains syntax, semantics, and best practices with runnable examples.

## Guide structure

| Section | Topics | v0.4 profile |
|---------|--------|--------------|
| [Basic syntax](/docs/language-guide/syntax-basics) | Keywords, identifiers, comments, literals | ✅ |
| [Variables and types](/docs/language-guide/variables-types) | Declaration, inference, mutability, primitive types | ✅ |
| [Control flow](/docs/language-guide/control-flow) | `si`/`sino`, `mientras`, `para cada`, `coincidir` | Partial |
| [Functions](/docs/language-guide/functions) | Declaration, parameters, return, closures, higher-order | ✅ |
| [Collections](/docs/language-guide/collections) | Arrays, lists, operations, iteration | Partial |
| [Modules](/docs/language-guide/modules) | `usar`, `publico`, organization, cycles | ✅ |
| [Error handling](/docs/language-guide/error-handling) | `intentar`/`rescatar`, error types, propagation | Experimental |
| [Concurrency](/docs/language-guide/concurrency) | Tasks, channels, patterns, limitations | Experimental |
| [FFI](/docs/language-guide/ffi) | C ABI, type mapping, safety, limitations | Experimental |
| [Advanced](/docs/language-guide/advanced) | Structs, enums, generics, traits, pattern matching | Experimental |

## Conventions in this guide

- **Code blocks** — Complete, runnable examples
- **Status labels** — `✅ Stable`, `⚠️ Experimental`, `❌ Not available`
- **Expected output** — Comments with `# =>` show the result

## Complete example

```bsk
# factorial.bsk
funcion factorial(n: entero) -> entero {
  si n <= 1 {
    retornar 1
  }
  retornar n * factorial(n - 1)
}

funcion main() {
  sea resultados = []
  para cada i en 1..=10 {
    resultados.agregar(factorial(i))
  }
  mostrar resultados
}

main()
# => [1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800]
```

## Feature status

### Stable (v0.4 profile)
- Basic syntax, variables, functions, basic control flow
- Types: `entero`, `texto`, `real`, `nulo`
- Modules and basic imports
- Core CLI

### Experimental (0.8.x)
- Generics, structs, enums/ADTs, traits, `coincidir`
- `para cada`, `intentar`/`rescatar`, file I/O
- `arreglo<T, N>`, `lista<T>`, ranges
- Concurrency (tasks + FIFO channels)
- FFI (C ABI, scalars/text)
- Native/WASM backends

### Not certified
- Task cancellation/timeout
- Advanced FFI (callbacks, C structs, sandbox)
- Production-ready public registry

## How to read this guide

1. **Beginners** — Start with [Basic syntax](/docs/language-guide/syntax-basics) and proceed sequentially
2. **Experienced developers** — Jump to the sections you care about
3. **Quick reference** — Use the [Syntax reference](/docs/syntax-reference/)
