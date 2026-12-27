---
sidebar_position: 8
title: 'Traits'
description: 'Reusable behavior contracts'
---

# Traits

> **Status:** Experimental (0.8.x)

Traits declare methods that types can implement, enabling bounded polymorphism.

## Key concepts

- Declaration with method signatures
- Per-type implementation
- Use as a bound in generics

## Example

```bsk
trait Mostrable { funcion mostrar(self) -> texto }
```
