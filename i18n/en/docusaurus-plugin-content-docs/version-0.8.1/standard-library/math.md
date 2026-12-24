---
sidebar_position: 4
title: 'Math and decimals'
description: 'BASILISCO 0.8.1 numeric model: scaled decimal real, built-in math functions, and real examples'
---

# Math and decimals

> **Status:** Stable (v0.4 profile) for the documented decimal model. Built-in math functions are available in the 0.8.x prototype.

BASILISCO represents the `real` type as a **scaled decimal** (an integer multiplied by a power of 10). This avoids typical binary floating-point surprises in common decimal calculations.

## What "scaled decimal" means

Instead of storing `0.1` as an approximate binary value (as many languages do with binary IEEE-754), BASILISCO uses an exact decimal representation for the values handled by this model.

```bsk
mostrar 0.1 + 0.2   # 0.3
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
| `abs(x)` | `abs(integer|real)` | Absolute value. |
| `max(a, b)` | `max(integer|real, integer|real)` | Larger of two values. |
| `min(a, b)` | `min(integer|real, integer|real)` | Smaller of two values. |
| `raiz(x)` | `raiz(real/integer)` | Square root. |
| `potencia(base, exp)` | `potencia(base, exponent)` | Power. |
| `redondear(x)` | `redondear(real)` | Rounding. |
| `piso(x)` | `piso(real)` | Floor. |
| `techo(x)` | `techo(real)` | Ceiling. |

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

- **Not binary IEEE-754:** do not expect binary artifacts like `0.30000000000000004`.
- **Decimal model, not symbolic math:** precision depends on the scaled-decimal representation.
- **Small math surface:** no built-in trigonometry, logarithms, or statistics stdlib is documented in 0.8.1.
- **For C/libm:** if you need C math functions, use [FFI](./ffi.md) (experimental).

## Common mistakes

- **Expecting binary rounding:** binary float mental models do not apply.
- **Confusing `real` and `entero`:** they are different types.
- **Not validating conversions:** `a_entero("abc")` fails; validate input.
- **Problematic divisions:** test scale/periodic divisions before depending on them.

## Practical notes

- Use `real` for decimal values where human decimal expectations matter.
- When comparing engines, VM and Tree-Walk should agree on the supported subset.
- Validate with:

```bash
basilisco analizar math.bsk
basilisco run math.bsk
```
