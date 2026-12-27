---
sidebar_position: 4
title: 'Literales'
description: 'Enteros de 64 bits, decimales exactos, reales binarios, texto, booleanos y nulo'
---

# Literales

> **Estado:** Estable (perfil v0.4)

BASILISCO distingue `decimal` (escala fija 9, exacto: `3.14`) de `real` (binario `f64`: `1.5e10`). Son tipos distintos sin conversión implícita.

## Conceptos clave

- Entero de 64 bits con signo: `42`, `-17` (el desbordamiento es error; sin hex/bin/oct ni separadores `_`)
- Decimal exacto (escala 9): `3.14`, `-0.5` · Real binario (`f64`): `1.5e10`, `2.0e-3`
- Texto UTF-8 entre comillas dobles, con escapes `\n`, `\t`, `\"`, `\\`
- Booleanos `verdadero`/`falso` y el literal `nulo`

## Ejemplo

```bsk
sea precio = 19.99
mostrar precio * 3   # 59.97 exacto (decimal)
```
