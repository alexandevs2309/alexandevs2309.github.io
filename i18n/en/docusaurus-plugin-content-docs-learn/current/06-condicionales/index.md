---
sidebar_position: 6
title: 'Conditionals'
description: 'Decide with `si`/`sino si`/`sino` and use conditionals as an expression.'
---

# Chapter 6: Conditionals

> **Status:** Stable (v0.4 profile)

## Objective

Decide with `si`/`sino si`/`sino` and use conditionals as an expression.

## Explanation

`si condicion { ... } sino si ... { ... } sino { ... }`. Without braces there is no implicit branch: always use blocks. A function can return the result of a `si` as its last expression.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
sea nota = 85
si nota >= 90 {
  mostrar "Sobresaliente"
} sino si nota >= 70 {
  mostrar "Aprobado"
} sino {
  mostrar "Suspenso"
}
```

## Expected output

```
Aprobado
```

## Common mistakes

- A condition without blocks
- Confusing `=` (assignment) with `==` (comparison)

Next chapter: **Loops** (use the navigation below).
