---
sidebar_position: 6
title: 'Colecciones'
description: 'Arreglos y listas en BASILISCO 0.8.1: creación, acceso, mutación, iteración y limitaciones (experimental).'
---

# Colecciones

Las colecciones agrupan múltiples valores. En BASILISCO 0.8.1 existen dos formas principales: **arreglos** de tamaño fijo y **listas** dinámicas.

> ⚠️ **Experimental en 0.8.x.** La cobertura de colecciones y sus métodos varía entre motores (VM, Tree-Walk, Nativo, WASM). La VM es la referencia principal.

## Resumen rápido

| Tipo | Tamaño | Estado | Cuándo usar |
|------|--------|--------|-------------|
| `arreglo<T, N>` | Fijo en tiempo de compilación | ⚠️ Experimental | Cantidad conocida, estructura estable |
| `lista<T>` | Dinámico | ⚠️ Experimental | Cantidad variable, agregar/quitar elementos |

## Arreglos (`arreglo<T, N>`)

Un arreglo tiene un tamaño fijo conocido al compilar.

### Declaración

```bsk
# Con anotación explícita
var numeros: arreglo<entero, 5> = [1, 2, 3, 4, 5]

# Arreglo de texto
var nombres: arreglo<texto, 3> = ["Ana", "Luis", "Marta"]
```

El tipo incluye el tipo de elemento (`T`) y el tamaño (`N`).

### Acceso por índice

Los índices empiezan en `0`.

```bsk
var numeros: arreglo<entero, 5> = [10, 20, 30, 40, 50]

mostrar numeros[0]  # => 10
mostrar numeros[4]  # => 50
```

Acceder fuera de rango es un error. Evita indexar sin validar cuando el índice proviene de entrada externa.

### Modificación

Si el arreglo es mutable, puedes reemplazar un elemento por índice.

```bsk
var numeros: arreglo<entero, 3> = [1, 2, 3]
numeros[1] = 20
mostrar numeros[1]  # => 20
```

No se puede cambiar el tamaño de un arreglo.

### Longitud

```bsk
var numeros: arreglo<entero, 5> = [1, 2, 3, 4, 5]
mostrar numeros.longitud  # => 5
```

### Cuándo usar arreglos

- El tamaño es conocido y fijo.
- Quieres una estructura simple sin crecimiento dinámico.
- Quieres expresar la restricción de tamaño en el tipo.

## Listas (`lista<T>`)

Una lista es una colección dinámica: puede crecer o reducirse.

### Creación

```bsk
# Lista con valores iniciales
sea numeros = [1, 2, 3]

# Lista vacía (recomendado anotar tipo)
sea vacia: lista<entero> = []
```

Cuando la lista está vacía, la anotación de tipo evita ambigüedad.

### Acceso y lectura

```bsk
sea numeros = [10, 20, 30]
mostrar numeros[0]  # => 10
mostrar numeros[2]  # => 30
```

### Mutación

```bsk
sea numeros = [1, 2, 3]

numeros.agregar(4)      # [1, 2, 3, 4]
numeros.insertar(0, 0)  # [0, 1, 2, 3, 4]
numeros.eliminar(2)     # elimina el índice 2
```

Notas:

- Los métodos mutables cambian la lista original.
- El comportamiento exacto de índices inválidos debe tratarse como error; valida antes de operar.

### Métodos comunes

| Método | Descripción | Mutabilidad | Estado |
|--------|-------------|-------------|--------|
| `longitud` / `len()` | Cantidad de elementos | No muta | Experimental |
| `esta_vacia()` / `is_empty()` | Indica si no tiene elementos | No muta | Experimental |
| `agregar(x)` / `push(x)` | Añade al final | Muta | Experimental |
| `insertar(i, x)` | Inserta en índice | Muta | Experimental |
| `eliminar(i)` / `remove(i)` | Elimina por índice | Muta | Experimental |
| `obtener(i)` / `get(i)` | Obtiene elemento por índice | No muta | Experimental |
| `indice_de(x)` / `index_of(x)` | Busca índice de un valor | No muta | Experimental |
| `contiene(x)` / `contains(x)` | Indica si contiene el valor | No muta | Experimental |
| `sub(inicio, fin)` / `slice(inicio, fin)` | Sublista | No muta | Experimental |
| `invertir()` / `reverse()` | Devuelve versión invertida | No muta | Experimental |
| `ordenar()` / `sort()` | Devuelve versión ordenada | No muta | Experimental |

> Los nombres disponibles pueden variar por implementación/motor. En caso de duda, usa la forma documentada por la stdlib y prueba en la VM.

### Ejemplo completo

```bsk
sea numeros: lista<entero> = [3, 1, 2]
numeros.agregar(4)

mostrar numeros.longitud   # => 4
mostrar numeros.contiene(2) # => verdadero
```

## Iteración

### `para cada` (experimental)

```bsk
sea frutas = ["manzana", "banana", "cereza"]

para cada fruta en frutas {
  mostrar fruta
}
```

Con índice (experimental, mayor cobertura en VM):

```bsk
sea frutas = ["manzana", "banana", "cereza"]

para cada i, fruta en frutas {
  mostrar texto(i) + ": " + fruta
}
```

### Iteración con `mientras` (alternativa estable)

Si necesitas evitar características experimentales, usa un índice manual:

```bsk
sea numeros = [10, 20, 30]
sea i = 0

mientras i < numeros.longitud {
  mostrar numeros[i]
  i = i + 1
}
```

> Esta alternativa asume indexación y `longitud` disponibles en tu contexto de ejecución. Si buscas estricta compatibilidad de perfil, verifica con el motor objetivo.

## Métodos funcionales (experimental)

Algunos motores (principalmente VM) soportan métodos de estilo funcional.

```bsk
sea numeros = [1, 2, 3, 4, 5, 6]

# Filtrar
sea pares = numeros.filtrar(funcion(n: entero) -> booleano {
  retornar n % 2 == 0
})

# Mapear
sea dobles = numeros.mapear(funcion(n: entero) -> entero {
  retornar n * 2
})

# Reducir
sea suma = numeros.reducir(0, funcion(acc: entero, n: entero) -> entero {
  retornar acc + n
})
```

Disponibilidad esperada:

- VM: soporte más completo.
- Tree-Walk: parcial/variable según el método.
- Nativo/WASM: no asumir soporte.

## Patrones comunes

### Construir una lista resultado

```bsk
sea datos = [1, 2, 3, 4, 5]
sea resultados: lista<entero> = []

para cada n en datos {
  resultados.agregar(n * 2)
}

mostrar resultados
# => [2, 4, 6, 8, 10]
```

### Filtrar manualmente

```bsk
sea precios = [10.0, 25.5, 100.0, 7.5, 50.0]
sea caros: lista<real> = []

para cada p en precios {
  si p > 20.0 {
    caros.agregar(p)
  }
}
```

### Acumular un total

```bsk
sea numeros = [1, 2, 3, 4]
sea total = 0

para cada n en numeros {
  total = total + n
}

mostrar total  # => 10
```

## Arreglo vs lista

| Característica | `arreglo<T, N>` | `lista<T>` |
|----------------|-----------------|------------|
| Tamaño | Fijo | Dinámico |
| Conocido en compilación | Sí (`N`) | No |
| Crecimiento | No | Sí (`agregar`, etc.) |
| Uso típico | Estructuras fijas | Colecciones variables |
| Estado 0.8.1 | Experimental | Experimental |
| Costo mental | Bajo | Medio (mutación) |

## Errores comunes

- **Índice fuera de rango**: validar índices, especialmente si vienen de entrada.
- **Lista vacía sin tipo**: anota `lista<T>`.
- **Confundir mutar con crear**: algunos métodos mutan, otros devuelven una nueva colección.
- **Asumir métodos funcionales en todos los motores**: hoy es más seguro en VM.
- **Usar colecciones como si fueran estables para todo el toolchain**: son experimentales en 0.8.x.

## Cuándo no usar colecciones avanzadas

- Si necesitas máxima compatibilidad del Perfil v0.4 y tu flujo no requiere colecciones tipadas.
- Si el backend objetivo es nativo/WASM y no has verificado soporte de la operación.
- Si una cantidad fija pequeña cabe mejor en variables explícitas.

## Estado actual (0.8.1)

| Característica | VM | Tree-Walk | Nativo | WASM |
|----------------|----|-----------|--------|------|
| `arreglo<T, N>` básico | Parcial/Experimental | Parcial | No asegurado | No asegurado |
| `lista<T>` básica | Parcial/Experimental | Parcial | No asegurado | No asegurado |
| `para cada` sobre colecciones | Experimental | Parcial | No asegurado | No asegurado |
| `filtrar/mapear/reducir` | Experimental (VM) | Variable | No | No |

> La tabla resume el estado práctico esperado para 0.8.x: úsala como guía conservadora, no como promesa de paridad completa.