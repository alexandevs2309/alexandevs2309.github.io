---
title: 'Concurrency (language)'
description: 'Tasks and FIFO channels'
---

# Concurrency (language)

Phase 10 approved: lightweight tasks + FIFO channels with VM/Tree-Walk parity on the supported subset. No cancellation, timeout, or `select`.

:::success Stable — v0.4 profile
- `iniciar_tarea`/`esperar_tarea`
- `crear_canal`/`enviar`/`recibir`/`cerrar_canal`
:::

:::caution Experimental — 0.8.x line
- Cancellation and timeout
- Bounded channels with backpressure
- Native/WASM support
:::

## Example

```bsk
sea c = crear_canal()
enviar(c, 1)
mostrar recibir(c)
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
