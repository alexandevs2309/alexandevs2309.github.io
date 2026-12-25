---
sidebar_position: 6
title: 'Concurrencia (stdlib)'
description: 'Primitivas de concurrencia en BASILISCO 0.8.1: tareas, canales FIFO, ejemplos, limitaciones y errores comunes'
---

# Concurrencia (stdlib)

> **Estado:** Experimental (0.8.x, fase 10 aprobada). No forma parte del perfil estable v0.4.

BASILISCO 0.8.1 expone concurrencia basada en **tareas** y **canales FIFO**. El modelo está pensado para comunicación por paso de mensajes. La paridad documentada se enfoca en el subconjunto soportado por VM y Tree-Walk.

## Primitivas disponibles

| Función | Propósito | Estado |
|---------|-----------|--------|
| `iniciar_tarea(funcion() { ... })` | Inicia una tarea y devuelve un handle | Experimental |
| `esperar_tarea(tarea)` | Espera el resultado de una tarea | Experimental |
| `cancelar_tarea(tarea)` | Marca la tarea para cancelación (next; no mata el hilo) | Experimental |
| `esperar_todas_tareas()` | Join explícito de las tareas del contexto (next) | Experimental |
| `crear_canal()` / `crear_canal(capacidad)` | Crea un canal FIFO | Experimental |
| `enviar(canal, valor)` | Envía un valor al canal | Experimental |
| `recibir(canal)` / `recibir(canal, timeout_ms?)` | Recibe un valor; timeout opcional en next | Experimental |
| `cerrar_canal(canal)` | Cierra el canal | Experimental |

## Tareas

### Iniciar y esperar una tarea

```bsk
sea t = iniciar_tarea(funcion() {
  retornar 7
})

mostrar esperar_tarea(t)   # 7
```

- `iniciar_tarea` recibe una función (comúnmente anónima) a ejecutar como tarea.
- `esperar_tarea` bloquea hasta obtener el resultado.

### Propagación de errores (patrón documentado)

Si la tarea falla, el error se observa al esperar:

```bsk
sea tarea = iniciar_tarea(funcion() {
  error "fallo"
})

intentar {
  sea r = esperar_tarea(tarea)
} rescatar e {
  mostrar "Tarea falló: " + e.mensaje
}
```

## Canales FIFO

Los canales son colas FIFO para comunicar tareas.

### Crear canal

```bsk
sea canal = crear_canal()      # canal sin buffer (rendez-vous), según docs
sea canal2 = crear_canal(10)   # canal con buffer de capacidad 10
```

### Enviar y recibir

```bsk
sea canal = crear_canal(2)
enviar(canal, 10)
enviar(canal, 20)
mostrar recibir(canal)   # 10
mostrar recibir(canal)   # 20
```

### Cierre de canal

```bsk
sea canal = crear_canal(2)
enviar(canal, 1)
enviar(canal, 2)
cerrar_canal(canal)
```

Comportamientos documentados:

- `cerrar_canal` es **idempotente**.
- Los valores ya encolados pueden drenarse antes de observar el cierre vacío.
- Enviar a un canal cerrado es un error.

## Ejemplo: productor y consumidor

```bsk
sea canal = crear_canal(5)

iniciar_tarea(funcion() {
  para cada i en 1..=5 {
    enviar(canal, i * 10)
  }
  cerrar_canal(canal)
})

# Consumidor (patrón simple; el patrón exacto de detección de cierre depende del caso)
para cada _ en 1..=5 {
  mostrar recibir(canal)
}
```

> **Nota:** la guía del lenguaje muestra patrones más elaborados. Como el área es experimental, usa patrones simples y probados en tu versión.

## Limitaciones (importantes)

- **Sin cancelación forzosa** (`cancelar_tarea` en next solo marca; sin puntos de cancelación en bucles).
- **Timeout solo en `recibir`** y solo en next (`recibir(canal, timeout_ms?)`); `esperar_tarea` sigue sin timeout.
- **Sin multiplexado** (`select`).
- **Sin soporte en backends nativo/WASM** (la concurrencia está pensada para VM/Tree-Walk en 0.8.1).
- **No es perfil v0.4:** comportamiento sujeto a cambios.
- **Riesgo de bloqueo:** esperar/recibir puede bloquear si la otra parte nunca envía/cierra según lo esperado.

## Errores comunes

- **Deadlock por orden de espera:** dos tareas esperando mutuamente o esperando un envío que nunca ocurre.
- **Olvidar cerrar canal:** el consumidor puede quedar bloqueado esperando más mensajes.
- **Enviar a canal cerrado:** produce error.
- **Asumir `select`:** no existe. **Asumir timeout en `esperar_tarea`:** tampoco; el timeout es de `recibir` y solo en next.
- **Usar concurrencia en backend no soportado:** en nativo/WASM no se debe asumir soporte.

## Notas prácticas

- Empieza con ejemplos de una sola tarea y un canal con buffer.
- Mantén los protocolos de mensajes simples (quién envía, cuántos mensajes, quién cierra).
- Prueba en VM (`--motor=vm`) y compara con Tree-Walk (`--motor=arbol`) si sospechas diferencia de motor.
- Para detalles y patrones, consulta la guía del lenguaje: [Concurrencia](/docs/language-guide/concurrency).
