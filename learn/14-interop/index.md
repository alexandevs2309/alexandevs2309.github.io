---
sidebar_position: 14
title: 'Interoperabilidad (FFI)'
description: 'Llamar bibliotecas C con `cargar_ffi`/`llamar_ffi` asumiendo sus límites.'
---

# Capítulo 14: Interoperabilidad (FFI)

> **Estado:** Experimental (0.8.x, fase 11 aprobada)

## Objetivo

Llamar bibliotecas C con `cargar_ffi`/`llamar_ffi` asumiendo sus límites.

## Explicación

FFI solo admite escalares y texto: sin callbacks, structs C, variadics ni sandbox. Los backends nativo/WASM rechazan FFI (BAS-7124). Trata toda frontera FFI como código inseguro y verifícalo.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
sea m = cargar_ffi("m")
mostrar llamar_ffi(m, "sqrt", [64.0], "real")
descargar_ffi(m)
```

## Salida esperada

```
8.0
```

## Errores frecuentes

- Pasar structs o listas a través de `llamar_ffi`
- Olvidar `descargar_ffi` al terminar

Siguiente capítulo: **Fin del itinerario — sigue con la Documentación** (usa la navegación inferior).
