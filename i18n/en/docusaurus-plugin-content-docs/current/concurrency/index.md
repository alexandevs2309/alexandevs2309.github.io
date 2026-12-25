---
sidebar_position: 1
title: 'Concurrency'
description: 'Tasks and FIFO channels'
---

# Concurrency

> **Status:** Experimental (0.8.x, phase 10 approved)

Simplified CSP model: lightweight tasks and FIFO channels. In 0.8.1 there is no cancellation or timeout; next adds cooperative cancellation (`cancelar_tarea`), a `recibir` timeout, and explicit join (`esperar_todas_tareas`). Still no `select` or configurable bounded channels.

## Key concepts

- `iniciar_tarea` / `esperar_tarea`
- `crear_canal`, `enviar`, `recibir`, `cerrar_canal`
- TW↔VM parity on the supported subset

## Example

```bsk
sea canal = crear_canal()
enviar(canal, 42)
mostrar recibir(canal)   # 42
```

## Notes and limitations

- Native/WASM backends reject concurrency
