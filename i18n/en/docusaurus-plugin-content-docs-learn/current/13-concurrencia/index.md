---
sidebar_position: 13
title: 'Concurrency'
description: 'Coordinate tasks and FIFO channels with no cancellation or timeout.'
---

# Chapter 13: Concurrency

> **Status:** Experimental (0.8.x, phase 10 approved)

## Objective

Coordinate tasks and FIFO channels with no cancellation or timeout.

## Explanation

`iniciar_tarea` launches a function; `esperar_tarea` collects its result (and its errors). `crear_canal`/`enviar`/`recibir`/`cerrar_canal` make up the producer–consumer model. There is no `select` or cancellation in 0.8.1.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
sea t = iniciar_tarea(funcion() { retornar 40 + 2 })
mostrar esperar_tarea(t)
```

## Expected output

```
42
```

## Common mistakes

- Expecting a timeout that does not exist
- Closing the channel twice expecting an error (it is idempotent, it does not fail)

Next chapter: **Interoperability** (use the navigation below).
