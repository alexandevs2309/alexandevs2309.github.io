---
sidebar_position: 4
title: 'Literals'
description: 'Integers, decimal reals, text, booleans, and null'
---

# Literals

> **Status:** Stable (v0.4 profile)

BASILISCO reals are **arbitrary-precision decimals** (scaled integer), not `f64`: they avoid the classic binary floating-point errors.

## Key concepts

- Integer: `42`, `-17`, `0xFF`, `0b1010`, with separator `1_000_000`
- Decimal real: `3.14`, `1.5e10`
- UTF-8 text in double quotes, with escapes `\n`, `\t`, `\"`, `\u{...}`
- Booleans `verdadero`/`falso` and the `nulo` literal

## Example

```bsk
sea precio = 19.99
mostrar precio * 3   # 59.97 exact (decimal)
```
