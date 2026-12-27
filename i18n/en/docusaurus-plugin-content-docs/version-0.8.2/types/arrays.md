---
sidebar_position: 3
title: 'Arrays'
description: 'Fixed-size arreglo<T, N>'
---

# Arrays

> **Status:** Experimental (0.8.x)

`arreglo<entero, 5>` declares a fixed-size array known at compile time, with a constant length.

## Key concepts

- Fixed size at compile time
- 0-based index access
- Requires `var` to mutate elements

## Example

```bsk
var numeros: arreglo<entero, 5> = [3, 8, 2, 9, 5]
mostrar numeros[1]   # 8
```

## Notes and limitations

- Coverage varies between VM and Tree-Walk; no support in native/WASM backends
