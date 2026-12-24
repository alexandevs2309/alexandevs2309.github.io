---
title: 'Collections'
description: 'Lists, arrays, and iteration'
---

# Collections

`[...]` literals let you get started from day one; `arreglo<T,N>` and the full `lista<T>` API are experimental.

:::success Stable — v0.4 profile
- List literals
- Zero-based indexing
- Iteration with `mientras` and indices
:::

:::caution Experimental — 0.8.x line
- Advanced list methods across all engines
- Functional iteration (`filtrar`/`mapear`/`reducir`)
:::

## Example

```bsk
sea xs = [1, 2, 3]
mostrar xs[0] + xs[2]
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
