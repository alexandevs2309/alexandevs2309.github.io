---
sidebar_position: 4
title: 'Sincronización'
description: 'Patrones de sincronización en BASILISCO 0.8.1 con tareas y canales FIFO: productor-consumidor y cierre explícito'
---

# Sincronización

> **Estado:** Experimental (0.8.x)

En 0.8.1, la sincronización se construye con las primitivas disponibles: **tareas** y **canales FIFO**. No hay mutexes, semáforos ni `select` como parte del subconjunto documentado; cancelación y timeouts llegan en `next` de forma limitada (ver nota en esta página). El patrón principal es **productor–consumidor** con cierre explícito del canal.

## Conceptos clave

- **Productor–consumidor**: una tarea envía valores; otra (o el hilo principal) los recibe.
- **Cierre como señal**: `cerrar_canal` indica que no habrá más valores.
- **Cierre idempotente**: evita efectos negativos por un cierre duplicado.
- **Esperar tarea**: `esperar_tarea` sincroniza el fin de la tarea y propaga errores.

## Patrón base: productor–consumidor

```bsk
sea c = crear_canal()

iniciar_tarea(funcion() {
  enviar(c, 1)
  enviar(c, 2)
  cerrar_canal(c)
})
```

El productor envía datos y luego cierra el canal. El consumidor recibe los valores en orden.

### Consumidor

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

## Sincronización de finalización

Hay dos señales distintas y útiles:

- **Datos recibidos**: indica qué produjo la tarea.
- **`esperar_tarea`**: indica que la tarea terminó y permite observar errores.

Usarlas juntas da un flujo claro: el canal transporta datos; la espera confirma terminación.

## Patrón: resultado único por canal

```bsk
sea c = crear_canal()

iniciar_tarea(funcion() {
  sea resultado = 21 * 2
  enviar(c, resultado)
  cerrar_canal(c)
})

mostrar recibir(c)  # 42
```

Útil cuando quieres separar el cálculo (tarea) de la recolección (receptor).

## Patrón: varios valores en secuencia

```bsk
sea c = crear_canal()

sea t = iniciar_tarea(funcion() {
  enviar(c, "inicio")
  enviar(c, "medio")
  enviar(c, "fin")
  cerrar_canal(c)
  retornar 3
})

mostrar recibir(c)  # inicio
mostrar recibir(c)  # medio
mostrar recibir(c)  # fin
mostrar esperar_tarea(t)  # 3
```

El orden FIFO hace que la secuencia sea fácil de razonar.

## Reglas prácticas de diseño

1. **Un productor responsable del cierre**: define quién cierra el canal.
2. **Cerrar al terminar**: no dejes canales abiertos si ya no habrá envíos.
3. **Esperar tareas**: no lances tareas “sueltas” si su error importa.
4. **Timeout solo donde existe**: en `next`, `recibir(canal, timeout_ms?)` limita la recepción; `esperar_tarea` sigue sin timeout. En 0.8.1 no hay ninguno de los dos.
5. **No asumas multiplexado**: sin `select`, evita diseños que dependan de esperar varios canales a la vez.

## Qué no hay en 0.8.1

- `select` para esperar múltiples canales/tareas.
- Timeouts de espera/recepción.
- Cancelación cooperativa o forzada integrada en la API.
- Primitivas de sincronización de bajo nivel (mutex/condvar) documentadas como parte de este modelo.

Si tu diseño depende de esto, simplifícalo al subconjunto soportado o evita concurrencia en esa ruta.

## Limitaciones y estado

- **Experimental (0.8.x)**.
- **CSP simplificado** con tareas y canales FIFO.
- **Paridad TW↔VM** en el subconjunto soportado.
- **Nativo/WASM** rechazan concurrencia.

## Errores comunes

- **No cerrar el canal al final**: deja al consumidor sin señal de terminación.
- **Múltiples cierres descoordinados**: el cierre es idempotente, pero el diseño queda confuso.
- **No esperar la tarea**: se pierde la propagación de errores.
- **Diseñar como si hubiera `select`**: lleva a flujos que no se pueden expresar directamente en 0.8.1.
- **Bloquearse por diseño**: sin timeout (o agotado en next) y sin cierre, un flujo que nunca envía/cierra puede quedar esperando indefinidamente.

## Ver también

- [Canales](./channels.md)
- [Tareas](./tasks.md)
- [Limitaciones](./limitations.md)
