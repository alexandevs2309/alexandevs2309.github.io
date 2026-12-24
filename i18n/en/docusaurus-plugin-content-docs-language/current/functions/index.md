---
title: 'Functions'
description: 'Declaration, return, higher-order functions, and recursion'
---

# Functions

Functions are first-class citizens in the supported subset: they can be passed as values and returned.

:::success Stable — v0.4 profile
- Typed signatures and explicit return
- Recursion
- Cross-module calls with `usar`
:::

:::caution Experimental — 0.8.x line
- Full closures across all engines
- Default/named parameters
:::

## Example

```bsk
funcion doble(n) { retornar n * 2 }
mostrar doble(21)
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
