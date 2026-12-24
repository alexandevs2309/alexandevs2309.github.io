---
sidebar_position: 8
title: 'Functions'
description: 'Define functions with typed parameters, return values, and recursion.'
---

# Chapter 8: Functions

> **Status:** Stable (v0.4 profile)

## Objective

Define functions with typed parameters, return values, and recursion.

## Explanation

Signature: `funcion nombre(a: tipo) -> tipo { retornar valor }`. The last expression without `retornar` also returns in the supported subset. Functions can call themselves (recursion), with no guaranteed tail-call optimization.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
funcion factorial(n: entero) -> entero {
  si n <= 1 { retornar 1 }
  retornar n * factorial(n - 1)
}
mostrar factorial(5)
```

## Expected output

```
120
```

## Common mistakes

- Returning a type different from the one declared
- Very deep recursion expecting tail-call optimization

Next chapter: **Collections** (use the navigation below).
