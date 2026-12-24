---
sidebar_position: 3
title: 'Arreglos'
description: 'Arreglos arreglo<T, N> en BASILISCO 0.8.1: tamaño fijo, indexación, mutabilidad y limitaciones experimentales.'
---

# Arreglos

`arreglo<T, N>` representa una colección de tamaño fijo conocido en tiempo de compilación.

> **Estado:** Experimental (0.8.x). La cobertura varía entre VM, Tree-Walk, nativo y WASM.

## Declaración

```bsk
var numeros: arreglo<entero, 5> = [3, 8, 2, 9, 5]
```

- `T` es el tipo de elemento.
- `N` es la cantidad fija de elementos.

## Acceso por índice

Los índices comienzan en 0.

```bsk
var numeros: arreglo<entero, 5> = [3, 8, 2, 9, 5]
mostrar numeros[0]   # 3
mostrar numeros[1]   # 8
mostrar numeros[4]   # 5
```

## Mutabilidad

Para modificar elementos, usa una variable mutable (`var`):

```bsk
var numeros: arreglo<entero, 3> = [1, 2, 3]
numeros[1] = 20
mostrar numeros[1]   # 20
```

Si el contenedor no es mutable, la asignación a un elemento debe ser rechazada.

## Longitud

La longitud de un arreglo fijo es conocida por su tipo/tamaño declarado.

```bsk
var numeros: arreglo<entero, 5> = [3, 8, 2, 9, 5]
mostrar numeros.longitud
```

## Iteración

Puedes recorrer arreglos con `para cada` (experimental):

```bsk
var numeros: arreglo<entero, 3> = [1, 2, 3]

para cada n en numeros {
  mostrar n
}
```

## Cuándo usar arreglos

Usa `arreglo<T, N>` cuando:
- El tamaño es fijo y conocido.
- Quieres un contrato de longitud explícito.
- Buscas un modelo de datos más estático.

Usa `lista<T>` cuando el tamaño cambia en tiempo de ejecución.

## Errores comunes

| Caso | Problema | Corrección |
|------|----------|------------|
| Índice fuera de rango | Acceso inválido | Usa índices entre `0` y `N-1` |
| Mutar sin `var` | Mutación no permitida | Declara con `var` |
| Tamaño incorrecto | No coincide con `N` | Ajusta el literal o el tipo |
| Asumir soporte en todos los backends | Experimental | Verifica con `basilisco analizar` |

## Limitaciones conocidas (0.8.x)

- Soporte experimental y variable por motor.
- Sin soporte completo garantizado en backends nativo/WASM.
- Algunas operaciones avanzadas pueden no estar disponibles.

## Ver también

- [Listas](./lists)
- [Colecciones (guía)](../language-guide/collections)
- [Tipos](./index.md)
