---
sidebar_position: 4
title: 'Synchronization'
description: 'Synchronization patterns in BASILISCO 0.8.1 with tasks and FIFO channels: producer-consumer and explicit close'
---

# Synchronization

> **Status:** Experimental (0.8.x)

In 0.8.1, synchronization is built with the available primitives: **tasks** and **FIFO channels**. There are no mutexes, semaphores, `select`, cancellation, or timeouts as part of the documented subset. The main pattern is **producer–consumer** with explicit channel close.

## Key concepts

- **Producer–consumer**: one task sends values; another (or main thread) receives them.
- **Close as signal**: `cerrar_canal` indicates no more values will come.
- **Idempotent close**: avoids negative effects from double-close.
- **Wait for task**: `esperar_tarea` synchronizes task end and propagates errors.

## Base pattern: producer–consumer

```bsk
sea c = crear_canal()

iniciar_tarea(funcion() {
  enviar(c, 1)
  enviar(c, 2)
  cerrar_canal(c)
})
```

The producer sends data then closes the channel. The consumer receives values in order.

### Consumer

```bsk
sea c = crear_canal()

sea t = iniciar_tarea(funcion() {
  enviar(c, 1)
  enviar(c, 2)
  cerrar_canal(c)
  retornar verdadero
})

mostrar recibir(c)  # 1
mostrar recibir(c)  # 2
esperar_tarea(t)
```

## Completion synchronization

There are two distinct useful signals:

- **Data received**: indicates what the task produced.
- **`esperar_tarea`**: indicates the task finished and lets you observe errors.

Using them together gives a clear flow: channel carries data; wait confirms termination.

## Pattern: single result via channel

```bsk
sea c = crear_canal()

iniciar_tarea(funcion() {
  sea resultado = 21 * 2
  enviar(c, resultado)
  cerrar_canal(c)
})

mostrar recibir(c)  # 42
```

Useful when you want to separate computation (task) from collection (receiver).

## Pattern: multiple values in sequence

```bsk
sea c = crear_canal()

sea t = iniciar_tarea(funcion() {
  enviar(c, "start")
  enviar(c, "middle")
  enviar(c, "end")
  cerrar_canal(c)
  retornar 3
})

mostrar recibir(c)  # start
mostrar recibir(c)  # middle
mostrar recibir(c)  # end
mostrar esperar_tarea(t)  # 3
```

FIFO order makes the sequence easy to reason about.

## Practical design rules

1. **One producer responsible for close**: define who closes the channel.
2. **Close when done**: don't leave channels open if no more sends will happen.
3. **Wait for tasks**: don't launch "loose" tasks if their errors matter.
4. **Don't assume timeout**: the current model provides none.
5. **Don't assume multiplexing**: without `select`, avoid designs that depend on waiting on multiple channels at once.

## What is not in 0.8.1

- `select` to wait on multiple channels/tasks.
- Wait/receive timeouts.
- Cooperative or forced cancellation built into the API.
- Low-level sync primitives (mutex/condvar) documented as part of this model.

If your design depends on this, simplify to the supported subset or avoid concurrency in that path.

## Limitations and status

- **Experimental (0.8.x)**.
- **Simplified CSP** with tasks and FIFO channels.
- **TW↔VM parity** in the supported subset.
- **Native/WASM** reject concurrency.

## Common mistakes

- **Not closing channel at the end**: leaves consumer without termination signal.
- **Uncoordinated multiple closes**: close is idempotent, but design becomes confusing.
- **Not waiting for task**: error propagation is lost.
- **Designing as if `select` existed**: leads to flows that can't be expressed directly in 0.8.1.
- **Deadlock by design**: without timeout/cancellation, a flow that never sends/closes can wait forever.

## See also

- [Channels](./channels.md)
- [Tasks](./tasks.md)
- [Limitations](./limitations.md)
