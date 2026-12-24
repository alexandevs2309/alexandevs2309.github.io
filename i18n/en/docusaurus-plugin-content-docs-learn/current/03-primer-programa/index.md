---
sidebar_position: 3
title: 'First program'
description: 'Write, analyze, and run your first `.bsk`, and format it.'
---

# Chapter 3: First program

> **Status:** Stable (v0.4 profile)

## Objective

Write, analyze, and run your first `.bsk`, and format it.

## Explanation

A program is a sequence of statements. `funcion` defines functions, `retornar` returns values, and `mostrar` prints. Run with `basilisco run`, validate without running with `basilisco analizar`, and format with `basilisco formatear`.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
funcion saludar(nombre) {
  retornar "Hola, " + nombre
}
mostrar saludar("mundo")
```

## Expected output

```
Hola, mundo
```

## Common mistakes

- Naming the file `.nx` (rejected, code 2) or without an extension
- Forgetting to run: `analizar` checks but does not execute

Next chapter: **Basic syntax** (use the navigation below).
