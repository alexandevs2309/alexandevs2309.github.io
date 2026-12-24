---
sidebar_position: 9
title: 'Colecciones'
description: 'Trabajar con listas literales `[1, 2, 3]`, indexación y recorrido.'
---

# Capítulo 9: Colecciones

> **Estado:** Experimental (`lista`/`arreglo` avanzados)

## Objetivo

Trabajar con listas literales `[1, 2, 3]`, indexación y recorrido.

## Explicación

Los literales de lista infieren su tipo. `arreglo<entero, 5>` (tamaño fijo) y los métodos de `lista<T>` son experimentales. El recorrido manual con índices y `mientras` es la alternativa siempre disponible.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
sea notas = [8, 6, 10, 8]
sea suma = 0
sea i = 0
mientras i < notas.longitud {
  suma = suma + notas[i]
  i = i + 1
}
mostrar suma
```

## Salida esperada

```
32
```

## Errores frecuentes

- Índice fuera de rango (las listas son base 0)
- Suponer métodos de lista que la 0.8.1 no garantiza en todos los motores

Siguiente capítulo: **Módulos** (usa la navegación inferior).
