---
sidebar_position: 7
title: 'Loops'
description: 'Repeat work with `mientras` and, experimentally, with `para cada` and ranges.'
---

# Chapter 7: Loops

> **Status:** Stable (`mientras`) · Experimental (`para cada`, ranges, `romper`/`continuar`)

## Objective

Repeat work with `mientras` and, experimentally, with `para cada` and ranges.

## Explanation

`mientras` is stable. `para cada elemento en coleccion` and ranges `1..=10` are experimental in 0.8.x. `romper`/`continuar` are also experimental.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
sea i = 0
mientras i < 3 {
  mostrar i
  i = i + 1
}
```

## Expected output

```
0
1
2
```

## Common mistakes

- Forgetting to increment the counter in `mientras` (infinite loop)
- Assuming `para cada` is stable across all engines

Next chapter: **Functions** (use the navigation below).
