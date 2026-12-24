---
sidebar_position: 3
title: 'Texto'
description: 'Texto UTF-8 en BASILISCO 0.8.1: literales, concatenación, conversión y funciones integradas de texto disponibles en el prototipo'
---

# Texto

> **Estado:** Núcleo usable para texto básico; funciones integradas de texto disponibles en el prototipo 0.8.x.

En BASILISCO, el texto se maneja como cadenas UTF-8. Además de literales y concatenación, el prototipo 0.8.1 expone funciones integradas para operaciones comunes.

## Básicos

| Capacidad | Ejemplo | Notas |
|-----------|---------|-------|
| Literal de texto | `"hola"` | Cadena UTF-8. |
| Escapes | `"\n"`, `"\""` | Según la sintaxis del lenguaje. |
| Concatenación | `"Hola, " + nombre` | Usa `+`. |
| Conversión a texto | `texto(42)` | Convierte valores a texto. |

```bsk
sea nombre = "BASILISCO"
mostrar "Hola, " + nombre
mostrar "n=" + texto(42)
```

## Funciones integradas de texto (prototipo 0.8.1)

Nombres reales expuestos por el prototipo (según `evaluador`/stdlib integrada):

| Función | Uso | Descripción |
|---------|-----|-------------|
| `longitud(x)` | `longitud("hola")` | Longitud. Para texto cuenta caracteres; también funciona con lista/arreglo/objeto. |
| `contiene(texto, sub)` | `contiene("basilisco", "basi")` | Comprueba si contiene una subcadena. |
| `empieza_con(texto, sub)` | `empieza_con("hola", "ho")` | Prefijo. |
| `termina_con(texto, sub)` | `termina_con("hola", "la")` | Sufijo. |
| `es_vacio(x)` | `es_vacio("")` | Vacío (texto/lista/arreglo). |
| `mayusculas(texto)` | `mayusculas("hola")` | A mayúsculas. |
| `minusculas(texto)` | `minusculas("HOLA")` | A minúsculas. |
| `recortar(texto)` | `recortar("  hi  ")` | Quita espacios al inicio/fin. |
| `reemplazar(texto, buscar, nuevo)` | `reemplazar("a-b", "-", "_")` | Reemplaza ocurrencias. |
| `subcadena(texto, inicio, fin)` | `subcadena("hola", 0, 2)` | Subcadena por índices de caracteres (`fin` exclusivo). |
| `dividir(texto, sep)` | `dividir("a,b", ",")` | Divide en lista. |
| `unir(lista, sep)` | `unir(lista, ",")` | Une lista en texto. |
| `repetir(texto, n)` | `repetir("ha", 3)` | Repite texto `n` veces. |
| `posicion(texto, sub)` | `posicion("hola", "la")` | Posición de subcadena (según implementación). |
| `a_entero(texto)` | `a_entero("42")` | Texto a entero. |
| `a_decimal(texto)` / `a_real(texto)` | `a_real("3.14")` | Texto a real/decimal. |
| `texto(valor)` | `texto(3.14)` | Valor a texto. |

> **Nota de precisión:** la tabla refleja nombres reales del prototipo 0.8.1. Algunas firmas/detalles de borde (por ejemplo valor de retorno de `posicion` cuando no encuentra) pueden variar; valida con un ejemplo pequeño en tu versión instalada.

## Ejemplos

```bsk
sea s = "  Hola, BASILISCO  "
mostrar recortar(s)
mostrar mayusculas("hola")
mostrar minusculas("HOLA")
mostrar reemplazar("hola-mundo", "-", " ")
mostrar subcadena("hola", 1, 4)      # "ola"
mostrar empieza_con("basilisco", "basi")
mostrar termina_con("basilisco", "isco")
mostrar contiene("basilisco", "lis")
mostrar longitud("hola")
mostrar repetir("ha", 3)
```

```bsk
sea partes = dividir("a,b,c", ",")
mostrar longitud(partes)
mostrar unir(partes, "-")
```

## Limitaciones

- **API en evolución:** estas funciones existen en el prototipo, pero no todas tienen el mismo nivel de formalización que el núcleo v0.4.
- **Unicode:** `longitud` y `subcadena` trabajan por caracteres (no bytes), lo cual es bueno para UTF-8; aun así prueba casos con acentos/emoji si son críticos.
- **Errores por tipo:** pasar tipos incorrectos produce error de tipo/firma.
- **No asumas métodos estilo OO:** son funciones (`mayusculas(s)`), no `s.mayusculas()`.

## Errores comunes

- **Concatenar sin convertir:** usa `"n=" + texto(42)`.
- **Índices fuera de rango en `subcadena`:** valida límites.
- **Esperar nombres en inglés:** usa los nombres reales (`mayusculas`, no `upper`).

## Notas prácticas

```bash
basilisco analizar texto.bsk
basilisco run texto.bsk
```
