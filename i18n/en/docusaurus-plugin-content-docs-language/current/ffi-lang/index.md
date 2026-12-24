---
title: 'Interoperability (language)'
description: 'C ABI bridge with explicit limits'
---

# Interoperability (language)

Phase 11 approved: `cargar_ffi`/`llamar_ffi`/`descargar_ffi` for scalars and text. Errors E1070–E1082. No sandbox.

:::success Stable — v0.4 profile
- Scalars and text
- Library and symbol verification
:::

:::caution Experimental — 0.8.x line
- Callbacks and C structs
- Variadics, opaque pointers, and raw buffers
- FFI on native/WASM backends (BAS-7124)
:::

## Example

```bsk
sea m = cargar_ffi("m")
mostrar llamar_ffi(m, "sqrt", [64.0], "real")
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
