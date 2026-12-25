---
sidebar_position: 2
title: 'Tasks'
description: 'iniciar_tarea and esperar_tarea'
---

# Tasks

> **Status:** Experimental (0.8.x)

A task runs a function in the background and delivers its result with `esperar_tarea`. Errors from the task propagate when it is awaited.

## Key concepts

- Creation with `iniciar_tarea(funcion)`
- Blocking wait with `esperar_tarea`
- No forced cancellation (`cancelar_tarea` marking only, in next) and no timeout in `esperar_tarea`

## Example

```bsk
sea t = iniciar_tarea(funcion() { retornar 1 + 2 })
mostrar esperar_tarea(t)   # 3
```
