---
sidebar_position: 2
title: 'Palabras clave'
description: 'Palabras reservadas de BASILISCO'
---

# Palabras clave

> **Estado:** Estable (perfil v0.4)

Las palabras clave controlan declaraciones, flujo y tipos. No pueden usarse como identificadores.

## Conceptos clave

- Declaración: `funcion`, `sea`, `var`, `retornar`, `mostrar`, `usar`, `publico`
- Control: `si`, `sino`, `sino si`, `mientras`, `para cada`, `intentar`, `rescatar`, `romper`, `continuar`
- Tipos: `entero`, `texto`, `real`, `nulo`, `arreglo`, `lista`
- Booleanos: `verdadero`, `falso`

## Ejemplo

```bsk
sea funcion = 1   # Error: palabra clave reservada
```

## Notas y limitaciones

- `para cada`, `intentar`/`rescatar`, `romper`/`continuar` son experimentales en 0.8.x
