---
sidebar_position: 5
title: 'Limitaciones de concurrencia'
description: 'Limitaciones del modelo de concurrencia: estado en 0.8.1 y novedades next (cancelación cooperativa, timeout en recibir, join explícito), sin select y sin soporte nativo/WASM'
---

# Limitaciones de concurrencia

> **Estado:** Experimental — fuera de garantía

La concurrencia de BASILISCO 0.8.1 es deliberadamente pequeña. Esta página lista lo que **no** está garantizado o **no** está disponible en la versión publicada, para evitar diseños que dependan de capacidades inexistentes. Las novedades `next` se señalan en cada sección.

## Resumen rápido

| Capacidad | Estado en 0.8.1 |
|---|---|
| Tareas (`iniciar_tarea`, `esperar_tarea`) | Experimental, soportado en subconjunto |
| Canales FIFO (`crear_canal`, `enviar`, `recibir`, `cerrar_canal`) | Experimental, soportado en subconjunto |
| Cancelación de tareas | 0.8.1: no disponible · next: `cancelar_tarea` (marca, no forzosa) |
| Timeout en `esperar_tarea` / `recibir` | 0.8.1: no disponible · next: `recibir(canal, timeout_ms?)`; `esperar_tarea` sigue sin timeout |
| `select` / multiplexado | No disponible |
| Canales acotados configurables | No disponible |
| Concurrencia en backend nativo/WASM | No soportada (rechazada) |

## 1. Cancelación de tareas (no disponible en 0.8.1)

En 0.8.1 no existe una API para cancelar una tarea en ejecución. En `next` llega `cancelar_tarea(id)`: marca la tarea (idempotente) sin matar su hilo; el efecto se observa en `esperar_tarea` (`tarea_cancelada`, E1097). No hay puntos de cancelación en bucles de usuario.

**Implicación de diseño:** una tarea debe terminar por su propia lógica. Si lanzas una tarea que nunca termina, no hay mecanismo estándar para detenerla desde fuera.

**Qué hacer en su lugar:**

- diseña tareas de vida corta y bien definida;
- usa canales para señalar condiciones de finalización dentro de tu propio protocolo (cuando sea posible).

## 2. Timeout en espera/recepción (no disponible en 0.8.1)

En 0.8.1, `esperar_tarea` y `recibir` no exponen timeout. En `next`, `recibir(canal, timeout_ms?)` acepta un timeout opcional en ms (`tiempo_agotado`, E1098); `esperar_tarea` sigue sin timeout y `recibir` sin timeout conserva el bloqueo indefinido.

**Implicación de diseño:** una espera puede bloquear indefinidamente si la tarea no termina o si nunca llega un valor/cierre esperado.

**Qué hacer en su lugar:**

- asegura que los productores cierren canales;
- asegura que las tareas retornen;
- evita flujos donde la condición de progreso sea ambigua.

## 3. Sin multiplexado (`select`)

No hay `select` para esperar varios canales o varias fuentes de eventos a la vez.

**Implicación de diseño:** no puedes escribir un bucle que “espere al primero que esté listo” entre múltiples canales.

**Qué hacer en su lugar:**

- reduce el diseño a un canal por responsabilidad;
- serializa la recepción cuando el orden sea conocido;
- reestructura el problema para no requerir multiplexado.

## 4. Sin canales acotados configurables

El subconjunto documentado no expone configuración de capacidad/buffer acotado.

**Implicación de diseño:** no asumas control fino de backpressure mediante tamaño de buffer configurable.

## 5. Sin soporte en nativo/WASM

Los backends **nativo** y **WASM** rechazan concurrencia en 0.8.1.

**Implicación de diseño:** un programa que usa tareas/canales no es portable a esos backends.

**Qué hacer en su lugar:**

- ejecuta con los motores soportados (VM por defecto, o Tree-Walk cuando corresponda al flujo soportado);
- separa la lógica concurrente de la lógica que quieras compilar/ejecutar en backends experimentales sin concurrencia.

```bash
# terminal
basilisco run --motor=vm concurrente.bsk
```

## 6. Subconjunto experimental

Aunque la fase 10 fue aprobada, el estado sigue siendo **experimental**:

- la API es pequeña y puede evolucionar;
- la garantía es sobre el subconjunto documentado, no sobre patrones avanzados;
- se prioriza paridad TW↔VM dentro de lo soportado.

## Lista de verificación antes de usar concurrencia

- [ ] Mi diseño no necesita cancelar tareas.
- [ ] Mi diseño no necesita timeouts.
- [ ] Mi diseño no necesita `select`.
- [ ] Sé qué canal se cierra y quién lo cierra.
- [ ] Espero las tareas para observar errores.
- [ ] No voy a ejecutar este código en nativo/WASM.

## Errores comunes

- **Portar patrones de Go/Rust/JS asumiendo features equivalentes**: BASILISCO 0.8.1 no implementa ese conjunto completo.
- **Quedar bloqueado por falta de cierre**: sin timeout (o agotado el timeout en `next`), un `recibir` esperando algo que nunca llegará bloquea el flujo.
- **Asumir que “experimental” significa “completo”**: experimental aquí significa subconjunto útil pero acotado.
- **Probar solo en VM y asumir nativo/WASM**: esos backends rechazan concurrencia.

## Ver también

- [Concurrencia](./index.md)
- [Tareas](./tasks.md)
- [Canales](./channels.md)
- [Sincronización](./synchronization.md)
