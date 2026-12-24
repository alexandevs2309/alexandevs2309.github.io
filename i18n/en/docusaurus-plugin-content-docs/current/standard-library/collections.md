---
sidebar_position: 5
title: 'Collections (stdlib)'
description: 'Operations over lists and arrays'
---

# Collections (stdlib)

> **Status:** Experimental (0.8.x)

Operations over collections depend on `lista<T>`/`arreglo<T,N>` (experimental) and on `para cada` iteration.

## Key concepts

- Iteration with `para cada`
- 0-based indexing
- Length and manual traversal as a stable alternative with `mientras`

## Example

```bsk
sea total = 0
sea i = 0
mientras i < 3 { total = total + i; i = i + 1 }
mostrar total   # 3
```
