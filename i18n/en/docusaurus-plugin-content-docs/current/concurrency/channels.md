---
sidebar_position: 3
title: 'Channels'
description: 'FIFO channels in BASILISCO 0.8.1: crear_canal, enviar, recibir, and cerrar_canal with idempotent close'
---

# Channels

> **Status:** Experimental (0.8.x)

Channels are the communication mechanism between tasks in BASILISCO. A channel transfers values in **FIFO** order (first in, first out).

## Key concepts

- **`crear_canal()`**: creates a new channel.
- **`enviar(channel, value)`**: sends a value to the channel.
- **`recibir(channel)`**: receives the next available value.
- **`cerrar_canal(channel)`**: closes the channel.
- **Idempotent close**: closing an already-closed channel should not cause unexpected behavior from double-close.
- **Drain before empty**: already-sent values can be received before the channel is reported as empty/closed to the consumer.

## Create a channel

```bsk
sea c = crear_canal()
```

The channel is used by passing reference `c` to `enviar`, `recibir`, and `cerrar_canal`.

## Send and receive

```bsk
sea c = crear_canal()
enviar(c, 42)
mostrar recibir(c)   # 42
```

Values are received in the same order they were sent:

```bsk
sea c = crear_canal()
enviar(c, 1)
enviar(c, 2)
enviar(c, 3)

mostrar recibir(c)  # 1
mostrar recibir(c)  # 2
mostrar recibir(c)  # 3
```

## Close a channel

```bsk
sea c = crear_canal()
enviar(c, "last")
cerrar_canal(c)
```

Closing signals there will be no more sends. It's useful so the consumer side knows when to stop.

### Idempotent close

Calling `cerrar_canal` more than once is safe in the documented model (idempotent). Still, clearer code closes the channel once, from the component responsible for producing.

## Communication between tasks

```bsk
sea c = crear_canal()

iniciar_tarea(funcion() {
  enviar(c, "hello")
})

mostrar recibir(c)   # hello
```

This shows the basic pattern: one task produces, the receiving code consumes.

## Producer with multiple values

```bsk
sea c = crear_canal()

sea t = iniciar_tarea(funcion() {
  enviar(c, 10)
  enviar(c, 20)
  enviar(c, 30)
  cerrar_canal(c)
  retornar "done"
})

mostrar recibir(c)  # 10
mostrar recibir(c)  # 20
mostrar recibir(c)  # 30
mostrar esperar_tarea(t)  # done
```

## What channels do not support in 0.8.1

- **Configurable bounded channels**: no documented capacity/buffer configuration for this subset.
- **`select`**: you can't multiplex waiting over multiple channels.
- **Timeout on `recibir`**: receive has no configurable timeout.
- **Undocumented advanced semantics**: avoid assuming behavior beyond FIFO + close + drain.

## Good practices

- Define which side is producer and which is consumer.
- Close the channel when no more values will be sent.
- Close from a single place when possible (even though close is idempotent).
- Use `esperar_tarea` to observe producer completion/errors.

## Limitations and status

- **Experimental (0.8.x, phase 10 approved)**.
- **FIFO** in the supported subset.
- **TW↔VM parity** in the supported subset.
- **Native/WASM**: reject concurrency.

## Common mistakes

- **Not closing the channel**: consumer may have no termination signal.
- **Closing from multiple uncoordinated sites**: although idempotent, it makes reasoning harder.
- **Assuming `select`**: it doesn't exist; structure flow with one channel or explicit coordination.
- **Assuming a 0.8.1 timeout**: `recibir` has no timeout in the published version (next adds `recibir(canal, timeout_ms?)`).
- **Assuming configurable-capacity channels**: not available in this subset.

## See also

- [Tasks](./tasks.md)
- [Synchronization](./synchronization.md)
- [Limitations](./limitations.md)
