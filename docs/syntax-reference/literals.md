---
sidebar_position: 4
title: 'Literales'
description: 'Enteros, reales decimales, texto, booleanos y nulo'
---

# Literales

> **Estado:** Estable (perfil v0.4)

Los reales de BASILISCO son **decimales de precisión arbitraria** (entero escalado), no `f64`: evitan los errores clásicos del punto flotante binario.

## Conceptos clave

- Entero: `42`, `-17`, `0xFF`, `0b1010`, con separador `1_000_000`
- Real decimal: `3.14`, `1.5e10`
- Texto UTF-8 entre comillas dobles, con escapes `\n`, `\t`, `\"`, `\u{...}`
- Booleanos `verdadero`/`falso` y el literal `nulo`

## Ejemplo

```bsk
sea precio = 19.99
mostrar precio * 3   # 59.97 exacto (decimal)
```
