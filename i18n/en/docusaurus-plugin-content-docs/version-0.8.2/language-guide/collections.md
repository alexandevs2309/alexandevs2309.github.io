---
sidebar_position: 5
title: 'Collections'
description: 'Arrays, lists, operations, and iteration'
---

# Collections

## Arrays (`arreglo<T, N>`) — Experimental

Arrays with a **fixed size** known at compile time.

```bsk
# Declaration with annotation
var numeros: arreglo<entero, 5> = [1, 2, 3, 4, 5]

# Inferred (experimental)
var letras = ["a", "b", "c"]  # arreglo<texto, 3>

# Index access (0-based)
mostrar numeros[0]    # => 1
mostrar numeros[4]    # => 5

# Modification (requires mutable var)
numeros[2] = 10
mostrar numeros       # => [1, 2, 10, 4, 5]

# Length (compile-time constant)
mostrar numeros.longitud  # => 5
```

### Array operations

```bsk
var a = [1, 2, 3]
var b = [4, 5, 6]

# Concatenation (creates a new array)
var c = a + b    # => [1, 2, 3, 4, 5, 6]

# Repetition
var d = a * 2    # => [1, 2, 3, 1, 2, 3]

# Equality
mostrar a == [1, 2, 3]  # => verdadero
```

## Lists (`lista<T>`) — Experimental

Collections with a **dynamic size**.

```bsk
# Creation
sea numeros = [1, 2, 3]           # lista<entero>
sea vacia: lista<entero> = []     # Explicit type required for empty list

# Mutable methods
numeros.agregar(4)                # [1, 2, 3, 4]
numeros.insertar(0, 0)            # [0, 1, 2, 3, 4]
numeros.eliminar(2)               # [0, 1, 3, 4] (removes index 2)
numeros.limpiar()                 # []

# Immutable methods (return a new list)
sea duplicados = numeros + [5, 6] # [1, 2, 3, 5, 6]
sea sublista = numeros.sub(1, 3)  # [2, 3] (indices 1..<3)
```

### Properties and methods

| Method | Description | Mutability |
|--------|-------------|------------|
| `longitud` / `len()` | Number of elements | Immutable |
| `esta_vacia()` / `is_empty()` | `verdadero` if length is 0 | Immutable |
| `agregar(x)` / `push(x)` | Appends to the end | Mutable |
| `insertar(i, x)` | Inserts at index | Mutable |
| `eliminar(i)` / `remove(i)` | Removes at index | Mutable |
| `obtener(i)` / `get(i)` | Element at index (optional) | Immutable |
| `indice_de(x)` / `index_of(x)` | First index of x (-1 if not found) | Immutable |
| `contiene(x)` / `contains(x)` | `verdadero` if it contains x | Immutable |
| `sub(inicio, fin)` / `slice(inicio, fin)` | Sublist [start, end) | Immutable |
| `invertir()` / `reverse()` | New reversed list | Immutable |
| `ordenar()` / `sort()` | New sorted list | Immutable |

## Iteration

### `para cada` over lists/arrays

```bsk
sea frutas = ["manzana", "banana", "cereza"]

# Value only
para cada fruta en frutas {
  mostrar fruta
}

# With index (experimental)
para cada i, fruta en frutas {
  mostrar i + ": " + fruta
}
```

### Functional methods (experimental)

```bsk
sea numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Filter
sea pares = numeros.filtrar(funcion(n) { n % 2 == 0 })
# => [2, 4, 6, 8, 10]

# Map
sea cuadrados = numeros.mapear(funcion(n) { n * n })
# => [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

# Reduce
sea suma = numeros.reducir(0, funcion(acc, n) { acc + n })
# => 55

# Find
sea primero_par = numeros.encontrar(funcion(n) { n % 2 == 0 })
# => 2

# All / any
mostrar todos(numeros, funcion(n) { n > 0 })     # => verdadero
mostrar alguno(numeros, funcion(n) { n > 100 })  # => falso
```

## Common patterns

### Accumulate in a loop

```bsk
sea datos = [1, 2, 3, 4, 5]
sea resultados: lista<entero> = []

para cada n en datos {
  resultados.agregar(n * 2)
}
# resultados => [2, 4, 6, 8, 10]
```

### Filter and transform

```bsk
sea precios = [10.0, 25.5, 100.0, 7.5, 50.0]

# Prices > 20 with 10% discount
sea con_descuento: lista<real> = []
para cada p en precios {
  si p > 20.0 {
    con_descuento.agregar(p * 0.9)
  }
}
# => [22.95, 90.0, 45.0]
```

### Group by criterion (experimental)

```bsk
sea palabras = ["casa", "perro", "gato", "coche", "sol"]

sea por_longitud: mapa<entero, lista<texto>> = {}
para cada p en palabras {
  sea len = p.longitud
  si no por_longitud.contiene_clave(len) {
    por_longitud[len] = []
  }
  por_longitud[len].agregar(p)
}
# => { 3: ["sol"], 4: ["casa", "perro", "gato", "coche"] }
```

## Comparison: Array vs List

| Feature | `arreglo<T, N>` | `lista<T>` |
|---------|-----------------|------------|
| Size | Fixed (compile-time) | Dynamic |
| Mutability | Mutable elements | Fully mutable |
| Performance | Better (stack/inline) | Heap allocation |
| Methods | Limited | Rich (push, pop, etc.) |
| Recommended use | Fixed data, high performance | Variable collections |

## Current status

> ⚠️ **Experimental in 0.8.x** — Coverage varies across engines (VM/Tree-Walk/Native/WASM).
> - `arreglo<T, N>`: Partial support
> - `lista<T>`: Partial support  
> - Functional methods (`filtrar`, `mapear`, `reducir`): VM only
> - `para cada` with index: VM only
> - `mapa<K, V>`: In development
