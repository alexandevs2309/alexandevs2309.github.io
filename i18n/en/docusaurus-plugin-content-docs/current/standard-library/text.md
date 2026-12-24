---
sidebar_position: 3
title: 'Text'
description: 'UTF-8 text in BASILISCO 0.8.1: literals, concatenation, conversion, and built-in text functions available in the prototype'
---

# Text

> **Status:** Usable core for basic text; built-in text functions available in the 0.8.x prototype.

In BASILISCO, text is handled as UTF-8 strings. Besides literals and concatenation, the 0.8.1 prototype exposes built-in functions for common operations.

## Basics

| Capability | Example | Notes |
|------------|---------|-------|
| Text literal | `"hello"` | UTF-8 string. |
| Escapes | `"\n"`, `"\""` | Per language syntax. |
| Concatenation | `"Hello, " + name` | Uses `+`. |
| Text conversion | `texto(42)` | Converts values to text. |

```bsk
sea name = "BASILISCO"
mostrar "Hello, " + name
mostrar "n=" + texto(42)
```

## Built-in text functions (0.8.1 prototype)

Real names exposed by the prototype (per evaluator/stdlib implementation):

| Function | Usage | Description |
|----------|-------|-------------|
| `longitud(x)` | `longitud("hello")` | Length. Counts characters for text; also works for list/array/object. |
| `contiene(text, sub)` | `contiene("basilisco", "basi")` | Checks whether it contains a substring. |
| `empieza_con(text, sub)` | `empieza_con("hello", "he")` | Prefix check. |
| `termina_con(text, sub)` | `termina_con("hello", "lo")` | Suffix check. |
| `es_vacio(x)` | `es_vacio("")` | Empty (text/list/array). |
| `mayusculas(text)` | `mayusculas("hello")` | Uppercase. |
| `minusculas(text)` | `minusculas("HELLO")` | Lowercase. |
| `recortar(text)` | `recortar("  hi  ")` | Trims leading/trailing spaces. |
| `reemplazar(text, find, repl)` | `reemplazar("a-b", "-", "_")` | Replaces occurrences. |
| `subcadena(text, start, end)` | `subcadena("hello", 0, 2)` | Substring by character indices (`end` exclusive). |
| `dividir(text, sep)` | `dividir("a,b", ",")` | Splits into a list. |
| `unir(list, sep)` | `unir(list, ",")` | Joins a list into text. |
| `repetir(text, n)` | `repetir("ha", 3)` | Repeats text `n` times. |
| `posicion(text, sub)` | `posicion("hello", "lo")` | Substring position (implementation-defined details). |
| `a_entero(text)` | `a_entero("42")` | Text to integer. |
| `a_decimal(text)` / `a_real(text)` | `a_real("3.14")` | Text to real/decimal. |
| `texto(value)` | `texto(3.14)` | Value to text. |

> **Precision note:** the table reflects real 0.8.1 prototype names. Some signatures/edge details (e.g. `posicion` return when not found) may vary; validate with a small example on your installed version.

## Examples

```bsk
sea s = "  Hello, BASILISCO  "
mostrar recortar(s)
mostrar mayusculas("hello")
mostrar minusculas("HELLO")
mostrar reemplazar("hello-world", "-", " ")
mostrar subcadena("hello", 1, 4)      # "ell"
mostrar empieza_con("basilisco", "basi")
mostrar termina_con("basilisco", "isco")
mostrar contiene("basilisco", "lis")
mostrar longitud("hello")
mostrar repetir("ha", 3)
```

```bsk
sea parts = dividir("a,b,c", ",")
mostrar longitud(parts)
mostrar unir(parts, "-")
```

## Limitations

- **Evolving API:** these functions exist in the prototype, but not all have the same formalization level as the v0.4 core.
- **Unicode:** `longitud` and `subcadena` work by characters (not bytes), which is good for UTF-8; still test accent/emoji cases if critical.
- **Type errors:** wrong types produce type/signature errors.
- **No OO-style methods:** use functions (`mayusculas(s)`), not `s.mayusculas()`.

## Common mistakes

- **Concatenating without conversion:** use `"n=" + texto(42)`.
- **Out-of-range indices in `subcadena`:** validate bounds.
- **Expecting English names:** use the real names (`mayusculas`, not `upper`).

## Practical notes

```bash
basilisco analizar text.bsk
basilisco run text.bsk
```
