---
title: 'Control Flow'
description: 'Conditionals, loops, and matching'
---

# Control Flow

`si`/`mientras` are the stable core. `para cada`, ranges, `romper`/`continuar`, `intentar`/`rescatar`, and `coincidir` are experimental.

:::success Stable — v0.4 profile
- `si` / `sino si` / `sino`
- `mientras`
- Early `retornar`
:::

:::caution Experimental — 0.8.x line
- `para cada` with index
- `coincidir` with guards
- `romper`/`continuar`
:::

## Example

```bsk
si verdadero { mostrar "si" } sino { mostrar "no" }
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
