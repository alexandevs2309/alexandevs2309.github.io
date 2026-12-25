---
sidebar_position: 4
title: 'Math and decimals'
description: 'BASILISCO 0.8.1 numeric model: entero, exact scale-9 decimal, and binary real (f64), with verified examples'
---

# Math and decimals

> **Status:** Stable (v0.4 profile) for the documented decimal model. Built-in math functions are available in the 0.8.x prototype.

BASILISCO has three distinct numeric types:

- **`entero`** (`i64`): signed 64-bit integer; overflow is an error.
- **`decimal`** (`DECIMAL(28,9)`): fixed scale 9, exact arithmetic within range. Literals with a dot and **no** exponent are `decimal` (`42.5`, `0.1`).
- **`real`** (`f64`, binary IEEE-754): literals **with** an exponent are `real` (`1e10`, `2.5e-3`, `0.1e0`), with the usual binary floating-point artifacts.

They are distinct types with no implicit conversion on assignment: `var r: real = 3.14` fails with E1004 (expected `real`, got `decimal`).

## Exact decimal vs. binary real (verified)

```bsk
mostrar 0.1 + 0.2       # 0.3                   (decimal: exact)
mostrar 0.1e0 + 0.2e0   # 0.30000000000000004   (real f64: binary)
```

## Basic arithmetic

```bsk
mostrar 1.5 + 2.25       # 3.75
mostrar 5.0 - 2.5        # 2.5
mostrar 0.2 * 0.2        # 0.04
mostrar 1.0 / 4.0        # 0.25
```

## Built-in math functions

The prototype exposes native math builtins. Names match the current implementation:

| Function | Usage | Description |
|----------|-------|-------------|
| `abs(x)` | `abs(entero|decimal|real)` | Absolute value. |
| `max(a, b)` | `max(entero|decimal|real, ...)` | Larger of two values. |
| `min(a, b)` | `min(entero|decimal|real, ...)` | Smaller of two values. |
| `raiz(x)` | `raiz(decimal|real)` | Square root. |
| `potencia(base, exp)` | `potencia(base, exponent)` | Power. |
| `redondear(x)` | `redondear(decimal|real)` | Rounding. |
| `piso(x)` | `piso(decimal|real)` | Floor. |
| `techo(x)` | `techo(decimal|real)` | Ceiling. |

> **Note:** exact signatures/type checks follow the 0.8.1 prototype behavior. If an edge case matters, verify with `basilisco analizar` and a small example.

### Examples

```bsk
mostrar abs(-10)
mostrar max(3, 9)
mostrar min(3, 9)
mostrar raiz(9.0)
mostrar potencia(2.0, 3.0)
mostrar redondear(3.6)
mostrar piso(3.9)
mostrar techo(3.1)
```

## Related numeric conversions

For text-to-number conversion, the language/prototype also exposes:

- `a_entero(text)` — converts text to integer.
- `a_decimal(text)` / `a_real(text)` — converts text to real/decimal.
- `texto(value)` — converts a value to text.

```bsk
sea n = a_entero("42")
sea x = a_real("3.14")
mostrar n
mostrar x
mostrar texto(n)
```

## Limitations

- **`decimal` is not binary, but `real` is:** `0.1 + 0.2` (decimal) gives exact `0.3`; `0.1e0 + 0.2e0` (real) gives `0.30000000000000004`.
- **Decimal model, not symbolic math:** precision depends on the scaled-decimal representation.
- **Small math surface:** no built-in trigonometry, logarithms, or statistics stdlib is documented in 0.8.1.
- **For C/libm:** if you need C math functions, use [FFI](./ffi.md) (experimental).

## Common mistakes

- **Confusing `decimal` with `real`:** `var r: real = 3.14` fails (E1004); use `3.14e0` or `a_real("3.14")`. And `entero(x)` is not a function: no such conversion exists.
- **Confusing `real` and `entero`:** they are different types.
- **Not validating conversions:** `a_entero("abc")` fails; validate input.
- **Problematic divisions:** test scale/periodic divisions before depending on them.

## Practical notes

- Use `decimal` for exact values (money, measurements) and `real` when you need exponents/`f64` magnitudes.
- When comparing engines, VM and Tree-Walk should agree on the supported subset.
- Validate with:

```bash
basilisco analizar math.bsk
basilisco run math.bsk
```
