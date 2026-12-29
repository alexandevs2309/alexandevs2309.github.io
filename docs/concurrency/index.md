---
sidebar_position: 1
title: 'Concurrencia'
description: 'Modelo de concurrencia de BASILISCO 0.8.2: tareas, canales FIFO, cancelación cooperativa y límites reales del subconjunto soportado'
---

# Concurrencia

> **Estado:** Experimental (0.8.x, fase 10 aprobada). Disponible en el runtime VM/Tree-Walk; no soportado en nativo/WASM.

BASILISCO 0.8.2 incluye un modelo de concurrencia **CSP simplificado** con dos primitivas:

- **Tareas**: unidades de ejecución lanzadas con `iniciar_tarea` y esperadas con `esperar_tarea`.
- **Canales FIFO**: comunicación entre tareas con `crear_canal`, `enviar`, `recibir` y `cerrar_canal`.

Además, 0.8.2 incorpora control básico cooperativo: `cancelar_tarea`, `esperar_todas_tareas` y `recibir` con timeout opcional.

## Referencia rápida

| Función | Firma | Qué hace |
|---|---|---|
| `iniciar_tarea` | `iniciar_tarea(funcion)` | Lanza una tarea en segundo plano y devuelve un handle de tarea. |
| `esperar_tarea` | `esperar_tarea(tarea)` | Espera la tarea y devuelve su resultado; propaga el error si la tarea falló. |
| `cancelar_tarea` | `cancelar_tarea(tarea)` | Marca la tarea como cancelada (cooperativo). No fuerza la detención del hilo. |
| `esperar_todas_tareas` | `esperar_todas_tareas()` | Espera a que terminen las tareas pendientes del contexto. |
| `crear_canal` | `crear_canal()` | Crea un canal FIFO y devuelve su handle. |
| `enviar` | `enviar(canal, valor)` | Envía un valor al canal. |
| `recibir` | `recibir(canal)` / `recibir(canal, timeout_ms)` | Recibe el siguiente valor. Con timeout (ms) espera hasta ese límite. |
| `cerrar_canal` | `cerrar_canal(canal)` | Cierra el canal. El cierre es idempotente. |

> Nota: los timeouts se expresan en milisegundos (`timeout_ms`).

## Ejemplo mínimo (canal)

```bsk
sea canal = crear_canal()
enviar(canal, 42)
mostrar recibir(canal)   # 42
cerrar_canal(canal)
```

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

## Ejemplo: timeout al recibir

```bsk
sea c = crear_canal()
# espera como máximo 100 ms por un valor
# si no llega, se produce un error de timeout
mostrar recibir(c, 100)
```

## Ejemplo: cancelación cooperativa

```bsk
sea t = iniciar_tarea(funcion() {
  # trabajo...
  retornar "ok"
})

cancelar_tarea(t)
# La cancelación es cooperativa: marca la tarea; no la mata a la fuerza.
```

## Modelo mental

### Tareas

Una tarea ejecuta una función. El valor devuelto por la función se obtiene con `esperar_tarea`. Si la tarea falla, el error se observa al llamar a `esperar_tarea`.

### Canales

Un canal es una cola FIFO: los valores se reciben en el mismo orden en que se envían. `cerrar_canal` señala que no habrá más envíos; el canal puede drenarse antes de considerarse vacío.

### Cancelación y timeout (0.8.2)

- `cancelar_tarea` es **cooperativa** (marca cancelación). No hay cancelación forzosa ni puntos de cancelación automáticos en bucles de usuario.
- `recibir(canal, timeout_ms)` permite limitar la espera de recepción.
- `esperar_todas_tareas()` hace un join explícito de las tareas pendientes del contexto.

## Compatibilidad de ejecución

- **VM / Tree-Walk**: subconjunto soportado (con paridad TW↔VM en lo soportado).
- **Nativo / WASM**: rechazan concurrencia.

## Limitaciones reales

- Sin cancelación forzosa de tareas (solo cooperativa).
- Sin timeout en `esperar_tarea` (el timeout disponible es el de `recibir`).
- Sin multiplexado (`select`).
- Sin canales con capacidad acotada configurable.
- Sin soporte en backends nativo/WASM.

Ver [Limitaciones de concurrencia](./limitations.md).

## Errores comunes

- Asumir que `cancelar_tarea` mata el hilo: solo marca cancelación.
- Esperar timeout en `esperar_tarea`: no existe en 0.8.2.
- Olvidar cerrar el canal cuando el consumidor depende de la señal de fin.
- Usar concurrencia en nativo/WASM: será rechazado.
- Asumir `select`: no está disponible.
