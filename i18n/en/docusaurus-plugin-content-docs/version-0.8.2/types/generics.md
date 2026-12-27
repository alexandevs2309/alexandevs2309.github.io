---
sidebar_position: 7
title: 'Generics'
description: 'Type parameters in functions and types'
---

# Generics

> **Status:** Experimental (0.8.x)

Generics let you write polymorphic code; monomorphization generates specializations per instantiated type in the VM.

## Key concepts

- `funcion identidad<T>(x: T) -> T`
- Generic types such as `lista<entero>`
- Constraints through traits (partial coverage)

## Example

```bsk
funcion doble_gen<T>(x: T) -> T { retornar x }
```
