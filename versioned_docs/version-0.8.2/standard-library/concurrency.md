---
sidebar_position: 6
title: 'Concurrencia (stdlib)'
description: 'Referencia de primitivas de concurrencia en BASILISCO 0.8.2: tareas, canales FIFO, cancelación cooperativa y timeout en recibir'
---

# Concurrencia (stdlib)

> **Estado:** Experimental (0.8.x, fase 10 aprobada). No forma parte del perfil estable v0.4. Soportado en VM/Tree-Walk; no soportado en nativo/WASM.

## Referencia rápida

| Función | Firma | Propósito |
|---|---|---|
| `iniciar_tarea` | `iniciar_tarea(funcion)` | Inicia una tarea y devuelve un handle. |
| `esperar_tarea` | `esperar_tarea(tarea)` | Espera el resultado; propaga errores de la tarea. |
| `cancelar_tarea` | `cancelar_tarea(tarea)` | Marca cancelación (cooperativa, no forzosa). |
| `esperar_todas_tareas` | `esperar_todas_tareas()` | Espera las tareas pendientes del contexto. |
| `crear_canal` | `crear_canal()` | Crea un canal FIFO. |
| `enviar` | `enviar(canal, valor)` | Envía un valor. |
| `recibir` | `recibir(canal)` / `recibir(canal, timeout_ms)` | Recibe un valor; timeout opcional en ms. |
| `cerrar_canal` | `cerrar_canal(canal)` | Cierra el canal (idempotente). |

## Ejemplo: tarea + canal

```bsk
sea c = crear_canal()

sea t = iniciar_tarea(funcion() {
  enviar(c, "hola")
  retornar verdadero
})

mostrar recibir(c)           # hola
mostrar esperar_tarea(t)     # verdadero
```

## Ejemplo: timeout en `recibir`

```bsk
sea c = crear_canal()
# espera hasta 100 ms
sea valor = recibir(c, 100)
```

## Ejemplo: cancelación cooperativa

```bsk
sea t = iniciar_tarea(funcion() {
  retornar 1
})
cancelar_tarea(t)   # marca cancelación; no mata el hilo
```

## Errores y limitaciones

- Sin cancelación forzosa (solo cooperativa) y sin puntos de cancelación automáticos en bucles de usuario.
- Sin timeout en `esperar_tarea` (el timeout disponible es el de `recibir`).
- Sin `select` y sin canales acotados configurables.
- Nativo/WASM rechazan concurrencia.

Para el modelo completo y casos de uso, ver [Concurrencia](../concurrency/index.md).
