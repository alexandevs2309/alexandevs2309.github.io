---
sidebar_position: 3
title: 'Canales'
description: 'Canales FIFO en BASILISCO 0.8.1: crear_canal, enviar, recibir y cerrar_canal con cierre idempotente'
---

# Canales

> **Estado:** Experimental (0.8.x)

Los canales son el mecanismo de comunicación entre tareas en BASILISCO. Un canal transfiere valores en orden **FIFO** (primero en entrar, primero en salir).

## Conceptos clave

- **`crear_canal()`**: crea un canal nuevo.
- **`enviar(canal, valor)`**: envía un valor al canal.
- **`recibir(canal)`**: recibe el siguiente valor disponible.
- **`cerrar_canal(canal)`**: cierra el canal.
- **Cierre idempotente**: cerrar un canal ya cerrado no debe causar un comportamiento inesperado por doble cierre.
- **Drenaje antes de vacío**: los valores ya enviados pueden recibirse antes de que el canal se reporte como vacío/cerrado al consumidor.

## Crear un canal

```bsk
sea c = crear_canal()
```

El canal se usa pasando la referencia `c` a `enviar`, `recibir` y `cerrar_canal`.

## Enviar y recibir

```bsk
sea c = crear_canal()
enviar(c, 42)
mostrar recibir(c)   # 42
```

Los valores se reciben en el mismo orden en que se enviaron:

```bsk
sea c = crear_canal()
enviar(c, 1)
enviar(c, 2)
enviar(c, 3)

mostrar recibir(c)  # 1
mostrar recibir(c)  # 2
mostrar recibir(c)  # 3
```

## Cerrar un canal

```bsk
sea c = crear_canal()
enviar(c, "ultimo")
cerrar_canal(c)
```

El cierre señala que no habrá más envíos. Es útil para que el lado consumidor sepa cuándo terminar.

### Cierre idempotente

Llamar a `cerrar_canal` más de una vez es seguro en el modelo documentado (idempotente). Aun así, el código más claro cierra el canal una sola vez, desde el componente responsable de producir.

## Comunicación entre tareas

```bsk
sea c = crear_canal()

iniciar_tarea(funcion() {
  enviar(c, "hola")
})

mostrar recibir(c)   # hola
```

Este ejemplo muestra el patrón básico: una tarea produce, el código receptor consume.

## Productor con varios valores

```bsk
sea c = crear_canal()

sea t = iniciar_tarea(funcion() {
  enviar(c, 10)
  enviar(c, 20)
  enviar(c, 30)
  cerrar_canal(c)
  retornar "fin"
})

mostrar recibir(c)  # 10
mostrar recibir(c)  # 20
mostrar recibir(c)  # 30
mostrar esperar_tarea(t)  # fin
```

## Qué no soportan los canales en 0.8.1

- **Canales acotados configurables**: no hay configuración de capacidad/buffer documentada para este subconjunto.
- **`select`**: no puedes multiplexar la espera sobre múltiples canales.
- **Timeout en `recibir`**: en 0.8.1 no es configurable; en next, `recibir(canal, timeout_ms?)`.
- **Semánticas avanzadas no documentadas**: evita asumir comportamiento fuera de FIFO + cierre + drenaje.

## Buenas prácticas

- Define qué lado es productor y cuál consumidor.
- Cierra el canal cuando no se enviarán más valores.
- Cierra desde un único lugar cuando sea posible (aunque el cierre sea idempotente).
- Usa `esperar_tarea` para observar la terminación/errores del productor.

## Limitaciones y estado

- **Experimental (0.8.x, fase 10 aprobada)**.
- **FIFO** en el subconjunto soportado.
- **Paridad TW↔VM** en el subconjunto soportado.
- **Nativo/WASM**: rechazan concurrencia.

## Errores comunes

- **No cerrar el canal**: el consumidor puede quedar sin señal de finalización.
- **Cerrar desde múltiples sitios sin coordinación**: aunque es idempotente, complica el razonamiento.
- **Asumir `select`**: no existe; estructura el flujo con un solo canal o coordinación explícita.
- **Asumir timeout en 0.8.1**: `recibir` no tiene timeout en la versión publicada (en next sí, con segundo argumento).
- **Asumir canales con capacidad configurable**: no está disponible en este subconjunto.

## Ver también

- [Tareas](./tasks.md)
- [Sincronización](./synchronization.md)
- [Limitaciones](./limitations.md)
