---
sidebar_position: 5
title: 'Structs'
description: 'Record types with typed fields'
---

# Structs

> **Status:** Experimental (0.8.x)

Structs group named, typed fields. They are part of the 0.8.x line with variable coverage.

## Key concepts

- Declaration with typed fields
- Instantiation with per-field values
- Access with `objeto.campo`

## Example

```bsk
tipo Punto = { x: entero, y: entero }
sea p = Punto { x: 1, y: 2 }
mostrar p.x   # 1
```
