---
sidebar_position: 3
title: 'Texto'
description: 'Referencia de texto en BASILISCO 0.8.2: literales, conversión y funciones integradas con firma y comportamiento base'
---

# Texto

> **Estado:** Núcleo usable para texto básico; funciones integradas disponibles en el prototipo 0.8.x.

El texto en BASILISCO es UTF-8. Las funciones de esta página son builtins (no requieren importar módulo).

## Referencia rápida

| Función | Firma | Retorna | Notas |
|---|---|---|---|
| `longitud` | `longitud(valor)` | `entero` | Para texto cuenta caracteres (Unicode), no bytes. También acepta lista/arreglo/objeto. |
| `contiene` | `contiene(texto, subtexto)` | `lógico` | `verdadero` si `subtexto` aparece en `texto`. |
| `empieza_con` | `empieza_con(texto, prefijo)` | `lógico` | Comprueba prefijo. |
| `termina_con` | `termina_con(texto, sufijo)` | `lógico` | Comprueba sufijo. |
| `es_vacio` | `es_vacio(valor)` | `lógico` | Funciona con texto, lista y arreglo. |
| `mayusculas` | `mayusculas(texto)` | `texto` | Convierte a mayúsculas. |
| `minusculas` | `minusculas(texto)` | `texto` | Convierte a minúsculas. |
| `recortar` | `recortar(texto)` | `texto` | Quita espacios al inicio y al final. |
| `reemplazar` | `reemplazar(texto, buscar, reemplazo)` | `texto` | Reemplaza ocurrencias. |
| `subcadena` | `subcadena(texto, inicio, fin)` | `texto` | Extrae por índices de caracteres; `fin` es exclusivo. |
| `dividir` | `dividir(texto, separador)` | `lista` de textos | Divide el texto. |
| `unir` | `unir(lista, separador)` | `texto` | Une elementos en un texto. |
| `repetir` | `repetir(texto, n)` | `texto` | Repite `n` veces. |
| `posicion` | `posicion(texto, subtexto)` | `entero` | Posición de la subcadena (comportamiento de borde: validar cuando no existe en tu versión). |
| `a_entero` | `a_entero(texto)` | `entero` | Convierte texto a entero. |
| `a_decimal` | `a_decimal(texto)` | `decimal` | Convierte texto a decimal. |
| `a_real` | `a_real(texto)` | `real` | Convierte texto a real. |
| `texto` | `texto(valor)` | `texto` | Convierte un valor a representación textual. |

## Literales y composición

```bsk
sea nombre = "BASILISCO"
mostrar "Hola, " + nombre
mostrar "n=" + texto(42)
```

## Ejemplos

```bsk
sea s = "  Hola, BASILISCO  "
mostrar recortar(s)                 # "Hola, BASILISCO"
mostrar mayusculas("hola")          # "HOLA"
mostrar minusculas("HOLA")          # "hola"
mostrar reemplazar("hola-mundo", "-", " ")  # "hola mundo"
mostrar subcadena("hola", 1, 4)     # "ola"
mostrar empieza_con("basilisco", "basi")    # verdadero
mostrar termina_con("basilisco", "isco")    # verdadero
mostrar contiene("basilisco", "lis")         # verdadero
mostrar longitud("hola")            # 4
mostrar repetir("ha", 3)            # "hahaha"
```

```bsk
sea partes = dividir("a,b,c", ",")
mostrar longitud(partes)   # 3
mostrar unir(partes, "-")  # "a-b-c"
```

## Conversión

```bsk
mostrar a_entero("42")
mostrar a_real("3.14")
mostrar texto(verdadero)
```

## Errores y notas

- **Firma/tipos:** si pasas argumentos de tipo o cantidad incorrecta, el runtime reporta error de firma/tipo.
- **Índices:** `subcadena` trabaja por índices de caracteres; valida límites en tu caso.
- **Unicode:** `longitud` y `subcadena` operan por caracteres (apto para UTF-8); prueba acentos/emoji si son críticos.
- **No son métodos:** se llaman como funciones (`mayusculas(s)`), no `s.mayusculas()`.
- **Estabilidad:** funciones disponibles en 0.8.x (prototipo); confirma casos borde en la versión instalada.
