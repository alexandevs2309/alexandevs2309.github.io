---
sidebar_position: 2
title: 'Primitive Types'
description: 'entero, decimal, real, texto, logico, and nulo: v0.4 profile domains and verified examples'
---

# Primitive types

> **Status:** Stable (v0.4 profile)

The primitive types in the v0.4 profile are `entero`, `decimal`, `real`, `texto`, `logico`, and `nulo`. They are distinct types: there is no implicit conversion on assignment.

## Key concepts

- `entero`: signed 64-bit integer (`i64`). Overflow is an error, not a wraparound value.
- `decimal`: fixed-scale-9 decimal (`DECIMAL(28,9)`, half-even rounding in operations). Literals with a dot and no exponent are `decimal`: `42.5`, `0.1`. Arithmetic is exact within range and scale.
- `real`: binary64 floating point (`f64`, IEEE-754). Literals with an exponent are `real`: `1e10`, `2.5e-3`, `0.1e0`. Like every `f64`, it has binary artifacts (`0.1e0 + 0.2e0` → `0.30000000000000004`).
- `texto`: UTF-8 sequence; concatenation with `+`, equality, and lexicographic comparison.
- `logico`: `verdadero` or `falso`; it does not convert to/from numbers.
- `nulo`: absence value, different from `falso`, `0`, and `""`. Only `nulo == nulo` and `nulo != nulo` are valid comparisons.

> **Common pitfall:** `var r: real = 3.14` is an error (E1004: expected `real`, got `decimal`), because `3.14` is a `decimal` literal. For a `real`, use an exponent literal (`3.14e0`) or the `a_real("3.14")` conversion.

## Example

```bsk
var precio: decimal = 3.14
var grande: real = 1e10
mostrar precio          # 3.14 (decimal)
mostrar grande          # 10000000000 (real)
mostrar 0.1 + 0.2       # 0.3 (exact decimal)
mostrar 0.1e0 + 0.2e0   # 0.30000000000000004 (real f64)
```
