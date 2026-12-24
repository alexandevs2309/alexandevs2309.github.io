---
sidebar_position: 12
title: 'Advanced programming'
description: 'Model data with structs/enums, write generics, and use `coincidir`.'
---

# Chapter 12: Advanced programming

> **Status:** Experimental (0.8.x)

## Objective

Model data with structs/enums, write generics, and use `coincidir`.

## Explanation

Structs, enums/ADTs, generics, traits, and `coincidir` form the most experimental area of 0.8.x: always validate with `analizar` and with the engine you plan to use in production (VM).

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
tipo Forma = Circulo { radio: real } | Rectangulo { ancho: real, alto: real }
funcion area(f) {
  coincidir f {
    caso Circulo { radio } => 3.14159 * radio * radio
    caso Rectangulo { ancho, alto } => ancho * alto
  }
}
mostrar area(Circulo { radio: 1.0 })
```

## Expected output

```
3.14159
```

## Common mistakes

- Presenting these features as stable in your project's documentation
- Forgetting the wildcard case `_` in a non-exhaustive `coincidir`

Next chapter: **Concurrency** (use the navigation below).
