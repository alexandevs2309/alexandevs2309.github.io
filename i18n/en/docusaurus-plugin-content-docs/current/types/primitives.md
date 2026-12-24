---
sidebar_position: 2
title: 'Primitive Types'
description: 'entero, decimal real, texto, booleano, and nulo'
---

# Primitive types

> **Status:** Stable (v0.4 profile)

The primitive types in the v0.4 profile are `entero`, `real`, `texto`, `booleano`, and `nulo`.

## Key concepts

- `entero`: arbitrary-precision signed integer
- `real`: scaled decimal (no `f64`)
- `texto`: UTF-8
- `nulo`: absence of value

## Example

```bsk
sea a: entero = 42
sea b: real = 3.14
mostrar a + entero(b)   # 45
```
