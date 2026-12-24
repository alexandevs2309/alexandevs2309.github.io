---
sidebar_position: 4
title: 'Listas'
description: 'Listas lista<T> en BASILISCO 0.8.1: creación, mutación, métodos comunes, iteración y estado experimental.'
---

# Listas

`lista<T>` representa una colección dinámica: puede crecer o reducirse durante la ejecución.

> **Estado:** Experimental (0.8.x). La disponibilidad de métodos y de iteración avanzada varía por motor.

## Creación

```bsk
sea numeros = [1, 2, 3]
sea nombres = ["Ana", "Luis", "Marta"]
```

### Lista vacía

Una lista vacía normalmente necesita anotación de tipo:

```bsk
sea vacia: lista<entero> = []
```

## Acceso e índice

```bsk
sea nums = [10, 20, 30]
mostrar nums[0]   # 10
mostrar nums[2]   # 30
```

Los índices son base 0.

## Mutación

```bsk
sea numeros = [1, 2, 3]
numeros.agregar(4)
mostrar numeros
```

Operaciones comunes (según guía de colecciones):

| Método | Descripción | Mutabilidad |
|--------|-------------|-------------|
| `agregar(x)` / `push(x)` | Añade al final | Mutable |
| `insertar(i, x)` | Inserta en índice | Mutable |
| `eliminar(i)` / `remove(i)` | Elimina por índice | Mutable |
| `limpiar()` | Vacía la lista | Mutable |

## Consulta y copia

| Método | Descripción |
|--------|-------------|
| `longitud` / `len()` | Cantidad de elementos |
| `esta_vacia()` / `is_empty()` | Si no tiene elementos |
| `obtener(i)` / `get(i)` | Obtiene elemento por índice |
| `indice_de(x)` / `index_of(x)` | Índice del valor |
| `contiene(x)` / `contains(x)` | Comprueba pertenencia |
| `sub(inicio, fin)` / `slice(inicio, fin)` | Sublista |
| `invertir()` / `reverse()` | Lista invertida |
| `ordenar()` / `sort()` | Lista ordenada |

> Los nombres exactos disponibles pueden depender del motor. Las formas mostradas en la guía son la referencia principal.

## Iteración

```bsk
sea frutas = ["manzana", "banana", "cereza"]

para cada fruta en frutas {
  mostrar fruta
}
```

Con índice (experimental):

```bsk
para cada i, fruta en frutas {
  mostrar i
  mostrar fruta
}
```

## Métodos funcionales (experimental)

Algunos motores soportan operaciones de estilo funcional:

```bsk
sea numeros = [1, 2, 3, 4, 5, 6]

# Ejemplos de la guía (cobertura variable por motor)
# sea pares = numeros.filtrar(funcion(n) { n % 2 == 0 })
# sea dobles = numeros.mapear(funcion(n) { n * 2 })
# sea suma = numeros.reducir(0, funcion(acc, n) { acc + n })
```

Verifica disponibilidad antes de usarlos en producción.

## Ejemplo completo

```bsk
sea datos = [1, 2, 3, 4, 5]
sea resultados: lista<entero> = []

para cada n en datos {
  resultados.agregar(n * 2)
}

mostrar resultados
```

## Arreglo vs lista

| Característica | `arreglo<T, N>` | `lista<T>` |
|----------------|-----------------|------------|
| Tamaño | Fijo | Dinámico |
| Conocido en compilación | Sí | No necesariamente |
| Mutación estructural | No (tamaño fijo) | Sí (agregar/eliminar) |
| Uso recomendado | Tamaño estable | Colecciones variables |
| Estado | Experimental | Experimental |

## Errores comunes

| Caso | Problema | Corrección |
|------|----------|------------|
| Lista vacía sin tipo | Tipo no inferible | `sea xs: lista<entero> = []` |
| Índice fuera de rango | Acceso inválido | Comprueba longitud |
| Mezclar tipos de elemento | Tipo inconsistente | Usa un solo tipo de elemento |
| Asumir métodos funcionales en todos los motores | Soporte parcial | Verifica con `basilisco analizar` |

## Limitaciones conocidas (0.8.x)

- `lista<T>` es experimental.
- Algunos métodos pueden no estar disponibles en todos los motores.
- `mapa<K, V>` aparece en la referencia, pero su cobertura está en desarrollo.

## Ver también

- [Arreglos](./arrays)
- [Colecciones (guía)](../language-guide/collections)
- [Tipos](./index.md)
