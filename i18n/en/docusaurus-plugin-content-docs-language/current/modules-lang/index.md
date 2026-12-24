---
title: 'Modules (language)'
description: 'usar, publico, and package organization'
---

# Modules (language)

A file is a module; the package is declared in `basilisco.toml` and locked with `basilisco.lock`.

:::success Stable — v0.4 profile
- `usar` with alias and selective import
- `publico`
- Cycle detection
- Local resolution (`paquetes/`, `vendor/`)
:::

:::caution Experimental — 0.8.x line
- Productive public remote registry
- Full TOML manifest compatibility
:::

## Example

```bsk
usar "lib/mate.bsk" como mate
mostrar mate.PI
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
