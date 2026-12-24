---
sidebar_position: 14
title: 'Interoperability (FFI)'
description: 'Call C libraries with `cargar_ffi`/`llamar_ffi` while respecting their limits.'
---

# Chapter 14: Interoperability (FFI)

> **Status:** Experimental (0.8.x, phase 11 approved)

## Objective

Call C libraries with `cargar_ffi`/`llamar_ffi` while respecting their limits.

## Explanation

FFI only supports scalars and text: no callbacks, C structs, variadics, or sandbox. Native/WASM backends reject FFI (BAS-7124). Treat every FFI boundary as unsafe code and verify it.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
sea m = cargar_ffi("m")
mostrar llamar_ffi(m, "sqrt", [64.0], "real")
descargar_ffi(m)
```

## Expected output

```
8.0
```

## Common mistakes

- Passing structs or lists through `llamar_ffi`
- Forgetting `descargar_ffi` when done

Next step: **End of the path — continue with the Documentation** (use the navigation below).
