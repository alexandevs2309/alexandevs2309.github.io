---
title: 'Spanish Syntax'
description: 'Keywords and conventions in Spanish'
---

# Spanish Syntax

Keywords are in Spanish (`funcion`, `sea`, `retornar`, `mostrar`, `si`, `mientras`, `para cada`...). Identifiers support the full alphabet, and `snake_case` in Spanish is recommended.

:::success Stable — v0.4 profile
- Reserved keywords for control flow and declarations
- Comments with `#`
- No mandatory semicolon
:::

:::caution Experimental — 0.8.x line
- `para cada` coverage outside the VM
:::

## Example

```bsk
para cada n en [1, 2, 3] { mostrar n }
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
