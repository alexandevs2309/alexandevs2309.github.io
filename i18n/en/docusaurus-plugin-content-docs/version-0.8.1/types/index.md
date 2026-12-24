---
sidebar_position: 1
title: 'Types'
description: 'Overview of the BASILISCO type system'
---

# Types

BASILISCO has a gradual type system: you can rely on inference or add explicit annotations.

## Type categories

| Category | Status | Examples |
|----------|--------|----------|
| Primitives | ✅ Stable | `entero`, `real`, `texto`, `booleano`, `nulo` |
| Fixed arrays | ⚠️ Experimental | `arreglo<entero, 5>` |
| Dynamic lists | ⚠️ Experimental | `lista<entero>` |
| Structs | ⚠️ Experimental | `tipo Punto = { x: entero, y: entero }` |
| Enums / ADTs | ⚠️ Experimental | `tipo Opcion<T> = Algun { valor: T } \| Ninguno` |
| Generics | ⚠️ Experimental | `funcion id<T>(x: T) -> T` |
| Traits | ⚠️ Experimental | `trait Mostrable { ... }` |
| Pattern matching | ⚠️ Experimental | `coincidir valor { ... }` |

## Sections

- [Primitive types](/docs/types/primitives)
- [Arrays](/docs/types/arrays)
- [Lists](/docs/types/lists)
- [Structs](/docs/types/structs)
- [Enums and ADTs](/docs/types/enums)
- [Generics](/docs/types/generics)
- [Traits](/docs/types/traits)
- [Pattern matching](/docs/types/pattern-matching)
