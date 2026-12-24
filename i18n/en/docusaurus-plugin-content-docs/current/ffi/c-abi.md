---
sidebar_position: 2
title: 'C ABI'
description: 'Calling convention used'
---

# C ABI

> **Status:** Experimental (0.8.x)

The bridge uses the system's C calling convention for functions with scalar/text arguments.

## Key concepts

- Text as a null-terminated C string
- Reals as `double` at the boundary
- Integers as 64-bit integers

## Example

```bsk
mostrar llamar_ffi(m, "pow", [2.0, 10.0], "real")   # 1024.0
```
