---
sidebar_position: 11
title: 'Manejo de errores'
description: 'Capturar fallos con `intentar`/`rescatar` y propagar errores con contexto.'
---

# Capítulo 11: Manejo de errores

> **Estado:** Experimental (0.8.x)

## Objetivo

Capturar fallos con `intentar`/`rescatar` y propagar errores con contexto.

## Explicación

`intentar { ... } rescatar e { ... }` captura errores lanzados con `error`. El objeto error expone al menos `tipo` y `mensaje`. Todo este capítulo es **experimental** en 0.8.x.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
intentar {
  error "fallo de ejemplo"
} rescatar e {
  mostrar "capturado: " + e.mensaje
}
```

## Salida esperada

```
capturado: fallo de ejemplo
```

## Errores frecuentes

- Relanzar sin contexto, perdiendo la causa
- Asumir `rescatar` en backends nativo/WASM (no soportado)

Siguiente capítulo: **Programación avanzada** (usa la navegación inferior).
