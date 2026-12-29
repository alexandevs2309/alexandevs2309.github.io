---
sidebar_position: 5
title: 'Diagnósticos y códigos de error'
description: 'Cómo leer diagnósticos de BASILISCO 0.8.2: formato archivo:línea:columna, códigos conocidos y familias de error'
---

# Diagnósticos y códigos de error

> Esta página es una referencia práctica. La fuente de verdad de códigos/mensajes es el runtime del repo (`prototipo/`).

## Formato

Los diagnósticos del compilador/runtime se reportan con ubicación y mensaje. Formato típico:

```text
archivo.bsk:línea:columna: [CÓDIGO] mensaje
```

Ejemplo (ilustrativo):

```text
main.bsk:3:5: error de tipos ...
```

## Códigos / familias conocidas (verificadas)

| Código | Dónde aparece | Significado |
|---|---|---|
| `E1070`–`E1082` | FFI | Errores de FFI (biblioteca/símbolo/firma/tipo/llamada/handle/buffer/puntero/ABI/carga/thread/FFI no disponible). Ver [FFI (stdlib)](../standard-library/ffi.md). |
| `BAS-7124` | Backend nativo/WASM + FFI | FFI rechazada en backends nativo/WASM. |

> La lista completa de códigos internos puede crecer en 0.x. Si ves un código no listado aquí, usa el mensaje y la ubicación como guía y contrástalo con el código fuente de la versión.

## Categorías comunes

- **Sintaxis/parseo**: token inesperado, estructura incompleta, etc.
- **Tipos/semántica**: tipos incompatibles, firmas inválidas, símbolo no definido.
- **Runtime**: división por cero, desbordamiento, índice fuera de rango, archivo no encontrado, permisos.
- **FFI**: familia `E1070`–`E1082`.
- **No soportado**: capacidad no disponible en el backend (ej. FS en wasm32).

## Buenas prácticas al reportar un error

1. Incluye el comando ejecutado (`basilisco run ...` / `analizar ...`).
2. Incluye el mensaje completo con `archivo:línea:col`.
3. Incluye versión (`basilisco --version`) y sistema operativo.
4. Adjunta un caso mínimo reproducible.
