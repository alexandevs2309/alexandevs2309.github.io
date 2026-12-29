---
sidebar_position: 5
title: 'Limitaciones de concurrencia'
description: 'Limitaciones reales del modelo de concurrencia en BASILISCO 0.8.2: qué soporta y qué no (sin select, sin cancelación forzosa, sin soporte nativo/WASM)'
---

# Limitaciones de concurrencia

> **Estado:** Experimental — subconjunto útil pero acotado.

Esta página lista lo que la concurrencia de BASILISCO 0.8.2 **soporta** y lo que **no** soporta, para evitar diseños que dependan de capacidades inexistentes.

## Resumen rápido

| Capacidad | Estado en 0.8.2 |
|---|---|
| Tareas (`iniciar_tarea`, `esperar_tarea`) | Soportado en VM/Tree-Walk (experimental) |
| Canales FIFO (`crear_canal`, `enviar`, `recibir`, `cerrar_canal`) | Soportado en VM/Tree-Walk (experimental) |
| Cancelación de tareas (`cancelar_tarea`) | Disponible, **cooperativa** (marca); no forzosa |
| Join de tareas pendientes (`esperar_todas_tareas`) | Disponible |
| Timeout en `recibir(canal, timeout_ms)` | Disponible (ms) |
| Timeout en `esperar_tarea` | No disponible |
| `select` / multiplexado | No disponible |
| Canales con capacidad acotada configurable | No disponible |
| Concurrencia en backend nativo/WASM | No soportada (rechazada) |

## 1. Cancelación cooperativa (no forzosa)

`cancelar_tarea(tarea)` marca la tarea como cancelada. No mata el hilo ni interrumpe ejecución de forma forzosa, y no hay puntos de cancelación automáticos en bucles de usuario.

**Implicación:** diseña tareas que terminen por su propia lógica y/o que observen condiciones de parada.

## 2. Timeout solo en `recibir`

`recibir` acepta un timeout opcional en milisegundos: `recibir(canal, timeout_ms)`. En cambio, `esperar_tarea` no tiene timeout.

**Implicación:** una espera de tarea puede bloquear si la tarea no termina. Asegura que las tareas retornen.

## 3. Sin multiplexado (`select`)

No hay forma de esperar al primero entre varios canales/fuentes.

**Implicación:** usa un canal por responsabilidad o serializa recepciones con un protocolo claro.

## 4. Sin canales acotados configurables

No se expone configuración de capacidad/buffer acotado.

## 5. Sin soporte en nativo/WASM

Los backends **nativo** y **WASM** rechazan concurrencia.

```bash
# ejecutar con motor soportado
basilisco run --motor=vm concurrente.bsk
basilisco run --motor=arbol concurrente.bsk
```

## 6. Alcance experimental

- API pequeña, puede evolucionar en 0.x.
- Garantía sobre el subconjunto documentado, no sobre patrones avanzados.
- Se prioriza paridad TW↔VM dentro de lo soportado.

## Lista de verificación

- [ ] No dependo de cancelación forzosa.
- [ ] No necesito timeout en `esperar_tarea`.
- [ ] No necesito `select`.
- [ ] Definí quién cierra cada canal.
- [ ] Espero tareas para observar errores.
- [ ] No ejecuto este código en nativo/WASM.

## Ver también

- [Concurrencia](./index.md)
- [Tareas](./tasks.md)
- [Canales](./channels.md)
- [Sincronización](./synchronization.md)
