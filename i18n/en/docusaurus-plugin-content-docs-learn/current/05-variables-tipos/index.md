---
sidebar_position: 5
title: 'Variables and types'
description: 'Declare with `sea`/`var`/`const`, infer types, and annotate them when appropriate.'
---

# Chapter 5: Variables and types

> **Status:** Stable (v0.4 profile)

## Objective

Declare with `sea`/`var`/`const`, infer types, and annotate them when appropriate.

## Explanation

`sea nombre = valor` infers the type and allows reassignment. `var nombre: tipo = valor` makes the contract explicit. `const` fixes compile-time values. Base types: `entero`, `real`, `texto`, `booleano`, `nulo`.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
sea contador = 0
contador = contador + 1
var nombre: texto = "BASILISCO"
mostrar contador
mostrar nombre
```

## Expected output

```
1
BASILISCO
```

## Common mistakes

- Reassigning a `const`
- Annotating an incompatible type (`var x: entero = "hola"`)

Next chapter: **Conditionals** (use the navigation below).
