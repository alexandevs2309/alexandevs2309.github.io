---
sidebar_position: 9
title: 'Collections'
description: 'Work with list literals `[1, 2, 3]`, indexing, and iteration.'
---

# Chapter 9: Collections

> **Status:** Experimental (advanced `lista`/`arreglo`)

## Objective

Work with list literals `[1, 2, 3]`, indexing, and iteration.

## Explanation

List literals infer their type. `arreglo<entero, 5>` (fixed size) and `lista<T>` methods are experimental. Manual traversal with indexes and `mientras` is the always-available alternative.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
sea notas = [8, 6, 10, 8]
sea suma = 0
sea i = 0
mientras i < notas.longitud {
  suma = suma + notas[i]
  i = i + 1
}
mostrar suma
```

## Expected output

```
32
```

## Common mistakes

- Out-of-range index (lists are 0-based)
- Assuming list methods that 0.8.1 does not guarantee across all engines

Next chapter: **Modules** (use the navigation below).
