---
sidebar_position: 2
title: 'Keywords'
description: 'BASILISCO reserved words'
---

# Keywords

> **Status:** Stable (v0.4 profile)

Keywords control declarations, flow, and types. They cannot be used as identifiers.

## Key concepts

- Declaration: `funcion`, `sea`, `var`, `retornar`, `mostrar`, `usar`, `publico`
- Control: `si`, `sino`, `sino si`, `mientras`, `para cada`, `intentar`, `rescatar`, `romper`, `continuar`
- Types: `entero`, `texto`, `real`, `nulo`, `arreglo`, `lista`
- Booleans: `verdadero`, `falso`

## Example

```bsk
sea funcion = 1   # Error: reserved keyword
```

## Notes and limitations

- `para cada`, `intentar`/`rescatar`, `romper`/`continuar` are experimental in 0.8.x
