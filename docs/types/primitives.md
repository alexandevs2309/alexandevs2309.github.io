---
sidebar_position: 2
title: 'Tipos primitivos'
description: 'entero, real decimal, texto, booleano y nulo'
---

# Tipos primitivos

> **Estado:** Estable (perfil v0.4)

Los tipos primitivos del perfil v0.4 son `entero`, `real`, `texto`, `booleano` y `nulo`.

## Conceptos clave

- `entero`: precisión arbitraria con signo
- `real`: decimal escalado (sin `f64`)
- `texto`: UTF-8
- `nulo`: ausencia de valor

## Ejemplo

```bsk
sea a: entero = 42
sea b: real = 3.14
mostrar a + entero(b)   # 45
```
