---
sidebar_position: 4
title: 'Lists'
description: 'lista<T> lists in BASILISCO 0.8.1: creation, mutation, common methods, iteration, and experimental status.'
---

# Lists

`lista<T>` represents a dynamic collection: it can grow or shrink during execution.

> **Status:** Experimental (0.8.x). Method availability and advanced iteration vary by engine.

## Creation

```bsk
sea numeros = [1, 2, 3]
sea nombres = ["Ana", "Luis", "Marta"]
```

### Empty list

An empty list usually needs a type annotation:

```bsk
sea vacia: lista<entero> = []
```

## Access and indexing

```bsk
sea nums = [10, 20, 30]
mostrar nums[0]   # 10
mostrar nums[2]   # 30
```

Indices are 0-based.

## Mutation

```bsk
sea numeros = [1, 2, 3]
numeros.agregar(4)
mostrar numeros
```

Common operations (per collections guide):

| Method | Description | Mutability |
|--------|-------------|------------|
| `agregar(x)` / `push(x)` | Adds to end | Mutable |
| `insertar(i, x)` | Inserts at index | Mutable |
| `eliminar(i)` / `remove(i)` | Removes by index | Mutable |
| `limpiar()` | Empties the list | Mutable |

## Query and copy

| Method | Description |
|--------|-------------|
| `longitud` / `len()` | Number of elements |
| `esta_vacia()` / `is_empty()` | Whether it has no elements |
| `obtener(i)` / `get(i)` | Gets element by index |
| `indice_de(x)` / `index_of(x)` | Index of value |
| `contiene(x)` / `contains(x)` | Membership check |
| `sub(inicio, fin)` / `slice(inicio, fin)` | Sublist |
| `invertir()` / `reverse()` | Reversed list |
| `ordenar()` / `sort()` | Sorted list |

> Exact available names may depend on engine. The forms shown in the guide are the main reference.

## Iteration

```bsk
sea frutas = ["apple", "banana", "cherry"]

para cada fruta en frutas {
  mostrar fruta
}
```

With index (experimental):

```bsk
para cada i, fruta en frutas {
  mostrar i
  mostrar fruta
}
```

## Functional methods (experimental)

Some engines support functional-style operations:

```bsk
sea numeros = [1, 2, 3, 4, 5, 6]

# Guide examples (coverage varies by engine)
# sea pares = numeros.filtrar(funcion(n) { n % 2 == 0 })
# sea dobles = numeros.mapear(funcion(n) { n * 2 })
# sea suma = numeros.reducir(0, funcion(acc, n) { acc + n })
```

Verify availability before using them in production.

## Complete example

```bsk
sea datos = [1, 2, 3, 4, 5]
sea resultados: lista<entero> = []

para cada n en datos {
  resultados.agregar(n * 2)
}

mostrar resultados
```

## Array vs list

| Feature | `arreglo<T, N>` | `lista<T>` |
|---------|-----------------|------------|
| Size | Fixed | Dynamic |
| Known at compile time | Yes | Not necessarily |
| Structural mutation | No (fixed size) | Yes (add/remove) |
| Recommended use | Stable size | Variable collections |
| Status | Experimental | Experimental |

## Common mistakes

| Case | Problem | Fix |
|------|---------|-----|
| Empty list without type | Type not inferable | `sea xs: lista<entero> = []` |
| Out-of-range index | Invalid access | Check length |
| Mixed element types | Inconsistent type | Use a single element type |
| Assuming functional methods on all engines | Partial support | Verify with `basilisco analizar` |

## Known limitations (0.8.x)

- `lista<T>` is experimental.
- Some methods may not be available on all engines.
- `mapa<K, V>` appears in the reference, but coverage is still in progress.

## See also

- [Arrays](./arrays)
- [Collections (guide)](../language-guide/collections)
- [Types](./index.md)
