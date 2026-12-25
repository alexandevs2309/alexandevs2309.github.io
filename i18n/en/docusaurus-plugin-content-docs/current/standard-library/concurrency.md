---
sidebar_position: 6
title: 'Concurrency (stdlib)'
description: 'BASILISCO 0.8.1 concurrency primitives: tasks, FIFO channels, examples, limitations, and common mistakes'
---

# Concurrency (stdlib)

> **Status:** Experimental (0.8.x, phase 10 approved). Not part of the stable v0.4 profile.

BASILISCO 0.8.1 exposes concurrency based on **tasks** and **FIFO channels**. The model is designed for message-passing communication. Documented parity focuses on the subset supported by VM and Tree-Walk.

## Available primitives

| Function | Purpose | Status |
|----------|---------|--------|
| `iniciar_tarea(funcion() { ... })` | Starts a task and returns a handle | Experimental |
| `esperar_tarea(task)` | Waits for a task result | Experimental |
| `crear_canal()` / `crear_canal(capacity)` | Creates a FIFO channel | Experimental |
| `enviar(channel, value)` | Sends a value to the channel | Experimental |
| `recibir(channel)` | Receives a value from the channel | Experimental |
| `cerrar_canal(channel)` | Closes the channel | Experimental |

## Tasks

### Start and wait for a task

```bsk
sea t = iniciar_tarea(funcion() {
  retornar 7
})

mostrar esperar_tarea(t)   # 7
```

- `iniciar_tarea` receives a function (commonly anonymous) to run as a task.
- `esperar_tarea` blocks until it gets the result.

### Error propagation (documented pattern)

If the task fails, the error is observed when waiting:

```bsk
sea tarea = iniciar_tarea(funcion() {
  error "failure"
})

intentar {
  sea r = esperar_tarea(tarea)
} rescatar e {
  mostrar "Task failed: " + e.mensaje
}
```

## FIFO channels

Channels are FIFO queues for task communication.

### Create channel

```bsk
sea canal = crear_canal()      # unbuffered (rendez-vous), per docs
sea canal2 = crear_canal(10)   # buffered channel with capacity 10
```

### Send and receive

```bsk
sea canal = crear_canal(2)
enviar(canal, 10)
enviar(canal, 20)
mostrar recibir(canal)   # 10
mostrar recibir(canal)   # 20
```

### Close channel

```bsk
sea canal = crear_canal(2)
enviar(canal, 1)
enviar(canal, 2)
cerrar_canal(canal)
```

Documented behaviors:

- `cerrar_canal` is **idempotent**.
- Already-queued values can be drained before observing empty-close.
- Sending to a closed channel is an error.

## Example: producer and consumer

```bsk
sea canal = crear_canal(5)

iniciar_tarea(funcion() {
  para cada i en 1..=5 {
    enviar(canal, i * 10)
  }
  cerrar_canal(canal)
})

# Consumer (simple pattern; exact close-detection pattern depends on case)
para cada _ en 1..=5 {
  mostrar recibir(canal)
}
```

> **Note:** the language guide shows more elaborate patterns. Since this area is experimental, use simple patterns tested on your version.

## Limitations (important)

- **No forced cancellation** (`cancelar_tarea` in next only marks the task; no cancellation points in user loops).
- **Timeout only on `recibir`** and only in next (`recibir(canal, timeout_ms?)`); `esperar_tarea` still has none.
- **No multiplexing** (`select`).
- **No support in native/WASM backends** (concurrency is intended for VM/Tree-Walk in 0.8.1).
- **Not v0.4 profile:** behavior may change.
- **Deadlock risk:** waiting/receiving can block if the other side never sends/closes as expected.

## Common mistakes

- **Deadlock by wait order:** two tasks waiting on each other or waiting for a send that never happens.
- **Forgetting to close channel:** consumer may block waiting for more messages.
- **Sending to closed channel:** produces an error.
- **Assuming `select`:** it doesn't exist. **Assuming an `esperar_tarea` timeout:** neither does (the timeout is on `recibir`, next only).
- **Using concurrency on unsupported backend:** don't assume support in native/WASM.

## Practical notes

- Start with single-task + one buffered-channel examples.
- Keep message protocols simple (who sends, how many messages, who closes).
- Test on VM (`--motor=vm`) and compare with Tree-Walk (`--motor=arbol`) if you suspect engine differences.
- For details and patterns, see the language guide: [Concurrency](/docs/language-guide/concurrency).
