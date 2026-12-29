---
sidebar_position: 5
title: 'Colecciones (stdlib)'
description: 'Referencia de funciones integradas para colecciones en BASILISCO 0.8.2: longitud, agregar, eliminar, ordenar, map/filtrar/reducir y utilidades'
---

# Colecciones (stdlib)

> **Estado:** Prototipo usable en 0.8.x. API de utilidades integrada (no completa como stdlib de lenguajes maduros).

Estas funciones operan sobre listas/arreglos (y algunas sobre otros tipos). Son builtins.

## Referencia rápida

| Función | Firma | Retorna | Notas |
|---|---|---|---|
| `longitud` | `longitud(valor)` | `entero` | Tamaño de lista/arreglo/texto/objeto. |
| `agregar` | `agregar(lista, valor)` | según implementación | Agrega un elemento a la colección. |
| `eliminar` | `eliminar(lista, indice)` | según implementación | Elimina un elemento por índice. |
| `invertir` | `invertir(lista)` | lista/arreglo | Invierte el orden. |
| `ordenar` | `ordenar(lista)` | lista/arreglo | Ordena elementos (comparables). |
| `map` | `map(lista, funcion)` | lista | Aplica una función a cada elemento. |
| `filtrar` | `filtrar(lista, funcion)` | lista | Conserva elementos que cumplan el predicado. |
| `reducir` | `reducir(lista, inicial, funcion)` | valor | Acumula un resultado. |
| `posicion` | `posicion(valor, buscado)` | `entero`/según caso | Busca posición (en texto/subcadena o colecciones según contexto). |
| `es_vacio` | `es_vacio(valor)` | `lógico` | Vacío para texto/lista/arreglo. |

> Nota: los nombres son reales del runtime 0.8.2. Los detalles exactos de mutación/retorno en algunos casos pueden variar por tipo; valida con un ejemplo pequeño en tu versión.

## Ejemplos

```bsk
var nums = [3, 1, 2]
agregar(nums, 4)
mostrar longitud(nums)
```

```bsk
sea nums = [1, 2, 3, 4]
sea dobles = map(nums, funcion(n) { retornar n * 2 })
sea pares = filtrar(nums, funcion(n) { retornar n % 2 == 0 })
sea suma = reducir(nums, 0, funcion(acc, n) { retornar acc + n })
mostrar dobles
mostrar pares
mostrar suma
```

```bsk
mostrar posicion("hola", "la")
```

## Errores y notas

- **Tipos:** pasar una colección/función con tipo incorrecto produce error de firma/tipo.
- **Índices:** `eliminar` requiere un índice válido.
- **Comparabilidad:** `ordenar` depende de que los elementos sean comparables.
- **Rendimiento:** estas utilidades son convenientes para prototipos; para cargas grandes, mide en tu caso.
