---
sidebar_position: 3
title: 'FFI types'
description: 'BASILISCO ↔ C mapping'
---

# FFI types

> **Status:** Experimental (0.8.x)

Only scalar types and text cross the boundary in 0.8.1.

## Key concepts

- `entero` ↔ C integer
- `real` ↔ `double`
- `texto` ↔ C string
- No structs, callbacks, or variadics

## Example

```bsk
sea s = "hola"
mostrar llamar_ffi(c, "strlen", [s], "entero")
```
