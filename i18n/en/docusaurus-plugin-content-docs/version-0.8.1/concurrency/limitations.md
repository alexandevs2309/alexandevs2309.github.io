---
sidebar_position: 5
title: 'Concurrency limitations'
description: 'What the current model does not guarantee'
---

# Concurrency limitations

> **Status:** Experimental — out of guarantee

We document the limitations instead of hiding them.

## Key concepts

- No task cancellation
- No timeout in `esperar_tarea`/`recibir`
- No multiplexing (`select`)
- No support on native/WASM backends

## Example

```bash
# terminal
basilisco run --motor=vm concurrente.bsk
```
