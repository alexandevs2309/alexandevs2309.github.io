---
title: 'Type System'
description: 'Inference, generics, structs, enums, and traits'
---

# Type System

Static typing with inference: the compiler deduces types and verifies HIR/MIR before execution. The advanced layer (generics with monomorphization, ADTs, traits) is experimental.

:::success Stable — v0.4 profile
- `entero`, `real` decimal, `texto`, `booleano`, `nulo`
- Inference from literals and optional annotations
- Verification in `analizar`
:::

:::caution Experimental — 0.8.x line
- Full `arreglo<T,N>`, `lista<T>`
- Traits and bounds on generics
- Advanced exhaustive pattern matching
:::

## Example

```bsk
var edad: entero = 25
mostrar edad
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
