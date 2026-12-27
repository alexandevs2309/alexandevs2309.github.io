---
sidebar_position: 2
title: 'Tipos primitivos'
description: 'entero, decimal, real, texto, logico y nulo: dominios del perfil v0.4 y ejemplos verificados'
---

# Tipos primitivos

> **Estado:** Estable (perfil v0.4)

Los tipos primitivos del perfil v0.4 son `entero`, `decimal`, `real`, `texto`, `logico` y `nulo`. Son tipos distintos: no hay conversión implícita al asignar entre ellos.

## Conceptos clave

- `entero`: entero con signo de 64 bits (`i64`). El desbordamiento es un error, no un valor envolvente.
- `decimal`: decimal de escala fija 9 (`DECIMAL(28,9)`, redondeo half-even al operar). Los literales con punto y sin exponente son `decimal`: `42.5`, `0.1`. La aritmética es exacta dentro del rango y la escala.
- `real`: coma flotante binaria de 64 bits (`f64`, IEEE-754). Los literales con exponente son `real`: `1e10`, `2.5e-3`, `0.1e0`. Como todo `f64`, tiene artefactos binarios (`0.1e0 + 0.2e0` → `0.30000000000000004`).
- `texto`: secuencia UTF-8; concatenación con `+`, igualdad y comparación lexicográfica.
- `logico`: `verdadero` o `falso`; no se convierte a/desde números.
- `nulo`: valor de ausencia, distinto de `falso`, `0` y `""`. Solo `nulo == nulo` y `nulo != nulo` son comparaciones válidas.

> **Aviso frecuente:** `var r: real = 3.14` es un error (E1004: se esperaba `real`, se obtuvo `decimal`), porque `3.14` es un literal `decimal`. Para un `real` usa un literal con exponente (`3.14e0`) o la conversión `a_real("3.14")`.

## Ejemplo

```bsk
var precio: decimal = 3.14
var grande: real = 1e10
mostrar precio          # 3.14 (decimal)
mostrar grande          # 10000000000 (real)
mostrar 0.1 + 0.2       # 0.3 (decimal exacto)
mostrar 0.1e0 + 0.2e0   # 0.30000000000000004 (real f64)
```
