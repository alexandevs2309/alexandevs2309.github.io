---
title: 'Error Handling'
description: 'try/catch, error, and propagation'
---

# Error Handling

The experimental model uses `intentar`/`rescatar` and `error` with `{tipo, mensaje, causa}` objects. No guarantees on experimental backends.

:::success Stable — v0.4 profile
- Runtime/syntax errors with location (CLI exit code 1)
- Validation with `analizar` before execution
:::

:::caution Experimental — 0.8.x line
- Full `intentar`/`rescatar`
- `Resultado<T,E>` type as a general idiom
:::

## Example

```bsk
intentar { error "ejemplo" } rescatar e { mostrar e.mensaje }
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
