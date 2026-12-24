---
sidebar_position: 11
title: 'Error handling'
description: 'Catch failures with `intentar`/`rescatar` and propagate errors with context.'
---

# Chapter 11: Error handling

> **Status:** Experimental (0.8.x)

## Objective

Catch failures with `intentar`/`rescatar` and propagate errors with context.

## Explanation

`intentar { ... } rescatar e { ... }` catches errors thrown with `error`. The error object exposes at least `tipo` and `mensaje`. This whole chapter is **experimental** in 0.8.x.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
intentar {
  error "fallo de ejemplo"
} rescatar e {
  mostrar "capturado: " + e.mensaje
}
```

## Expected output

```
capturado: fallo de ejemplo
```

## Common mistakes

- Rethrowing without context, losing the cause
- Assuming `rescatar` works in native/WASM backends (not supported)

Next chapter: **Advanced programming** (use the navigation below).
