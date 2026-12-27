---
sidebar_position: 4
title: 'Literals'
description: '64-bit integers, exact decimals, binary reals, text, booleans, and null'
---

# Literals

> **Status:** Stable (v0.4 profile)

BASILISCO distinguishes `decimal` (fixed scale 9, exact: `3.14`) from `real` (binary `f64`: `1.5e10`). They are distinct types with no implicit conversion.

## Key concepts

- Signed 64-bit integer: `42`, `-17` (overflow is an error; no hex/bin/oct or `_` separators)
- Exact decimal (scale 9): `3.14`, `-0.5` · Binary real (`f64`): `1.5e10`, `2.0e-3`
- UTF-8 text in double quotes, with escapes `\n`, `\t`, `\"`, `\\`
- Booleans `verdadero`/`falso` and the `nulo` literal

## Example

```bsk
sea precio = 19.99
mostrar precio * 3   # 59.97 exact (decimal)
```
