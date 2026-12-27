---
sidebar_position: 1
title: 'FFI'
description: 'Interoperability with C libraries'
---

# FFI

> **Status:** Experimental (0.8.x, phase 11 approved)

C ABI bridge: you load a shared library and call functions with scalar types and text.

## Key concepts

- `cargar_ffi`, `llamar_ffi`, `descargar_ffi`
- Scalars and text only
- No sandbox: C code runs in the same process

## Example

```bsk
sea m = cargar_ffi("m")
mostrar llamar_ffi(m, "sqrt", [64.0], "real")
descargar_ffi(m)
```
