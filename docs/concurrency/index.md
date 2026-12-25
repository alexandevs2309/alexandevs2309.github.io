---
sidebar_position: 1
title: 'Concurrencia'
description: 'Modelo de concurrencia de BASILISCO 0.8.1: tareas, canales FIFO, estado experimental y límites del subconjunto soportado'
---

# Concurrencia

> **Estado:** Experimental (0.8.x, fase 10 aprobada)

BASILISCO 0.8.1 incluye un modelo de concurrencia **CSP simplificado** basado en dos primitivas:

- **Tareas**: unidades de ejecución lanzadas con `iniciar_tarea` y esperadas con `esperar_tarea`.
- **Canales FIFO**: comunicación entre tareas con `crear_canal`, `enviar`, `recibir` y `cerrar_canal`.

El objetivo de este subconjunto es ofrecer coordinación básica y predecible. No es un runtime de concurrencia completo: en 0.8.1 faltaban cancelación y timeouts (next añade cancelación cooperativa, timeout en `recibir` y join explícito), y siguen faltando `select` y canales acotados configurables.

## Conceptos clave

- **`iniciar_tarea(funcion)`**: lanza una tarea en segundo plano.
- **`esperar_tarea(tarea)`**: espera el resultado; también propaga errores de la tarea.
- **`crear_canal()`**: crea un canal FIFO.
- **`enviar(canal, valor)`**: envía un valor al canal.
- **`recibir(canal)`**: recibe el siguiente valor disponible. En `next` acepta un segundo argumento opcional: `recibir(canal, timeout_ms)`.
- **`cancelar_tarea(tarea)`** (next): marca la tarea para cancelación; no mata su hilo.
- **`esperar_todas_tareas()`** (next): join explícito de todas las tareas pendientes del contexto.
- **`cerrar_canal(canal)`**: cierra el canal (cierre idempotente).
- **Paridad TW↔VM**: el subconjunto soportado busca el mismo comportamiento entre Tree-Walk y VM.

## Ejemplo mínimo

```bsk
sea canal = crear_canal()
enviar(canal, 42)
mostrar recibir(canal)   # 42
```

## Ejemplo con tarea y canal

```bsk
sea c = crear_canal()

sea t = iniciar_tarea(funcion() {
  enviar(c, "hola")
  retornar verdadero
})

mostrar recibir(c)           # hola
mostrar esperar_tarea(t)     # verdadero
```

Este patrón combina comunicación (canal) con sincronización de finalización (esperar la tarea).

## Modelo mental

### Tareas

Una tarea ejecuta una función. El valor devuelto por la función se obtiene al esperar la tarea. Si la tarea falla, el error se observa al llamar a `esperar_tarea`.

### Canales

Un canal es una cola FIFO: los valores se reciben en el mismo orden en que se envían. El cierre permite señalar que no habrá más envíos; el canal puede drenarse antes de considerarse vacío.

## Paso a paso: productor–consumidor simple

1. Crea un canal con `crear_canal()`.
2. Inicia una tarea productora que envíe valores.
3. Consume valores con `recibir()`.
4. Cierra el canal cuando ya no haya más envíos.
5. Espera la tarea si necesitas observar su finalización o errores.

```bsk
sea c = crear_canal()

sea productor = iniciar_tarea(funcion() {
  enviar(c, 1)
  enviar(c, 2)
  cerrar_canal(c)
  retornar "listo"
})

mostrar recibir(c)   # 1
mostrar recibir(c)   # 2
mostrar esperar_tarea(productor)  # listo
```

## Compatibilidad de ejecución

- **VM / Tree-Walk**: el subconjunto de concurrencia está definido para el runtime soportado (con paridad TW↔VM en lo soportado).
- **Nativo / WASM**: rechazan concurrencia. No esperes que el mismo programa concurrente funcione en esos backends en 0.8.1.

## Limitaciones importantes (0.8.1)

- Sin cancelación forzosa de tareas (en next, `cancelar_tarea` solo marca; sin puntos de cancelación en bucles).
- Sin timeout en `esperar_tarea`; el timeout de `recibir` solo existe en next.
- Sin multiplexado (`select`).
- Sin canales acotados configurables.
- Sin soporte en backends nativo/WASM.

Ver [Limitaciones de concurrencia](./limitations.md).

## Errores comunes

- **Esperar timeout en `esperar_tarea`**: no existe (en next, el timeout es solo de `recibir`).
- **Diseñar con cancelación forzosa**: no existe; `cancelar_tarea` (next) solo marca la tarea.
- **Olvidar cerrar el canal**: el consumidor puede no tener una señal clara de fin.
- **Usar concurrencia en nativo/WASM**: esos backends la rechazan.
- **Asumir `select`**: no está disponible en 0.8.1.

## Resumen

| Primitiva | Función |
|---|---|
| Tareas | `iniciar_tarea`, `esperar_tarea` |
| Canales | `crear_canal`, `enviar`, `recibir`, `cerrar_canal` |
| Estado | Experimental (fase 10 aprobada) |
| Modelo | CSP simplificado, FIFO |
