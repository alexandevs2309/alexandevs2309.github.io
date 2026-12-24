---
sidebar_position: 13
title: 'Concurrencia'
description: 'Coordinar tareas y canales FIFO sin cancelación ni timeout.'
---

# Capítulo 13: Concurrencia

> **Estado:** Experimental (0.8.x, fase 10 aprobada)

## Objetivo

Coordinar tareas y canales FIFO sin cancelación ni timeout.

## Explicación

`iniciar_tarea` lanza una función; `esperar_tarea` recoge su resultado (y sus errores). `crear_canal`/`enviar`/`recibir`/`cerrar_canal` componen el modelo productor–consumidor. No hay `select` ni cancelación en 0.8.1.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
sea t = iniciar_tarea(funcion() { retornar 40 + 2 })
mostrar esperar_tarea(t)
```

## Salida esperada

```
42
```

## Errores frecuentes

- Esperar un timeout que no existe
- Cerrar el canal dos veces esperando error (es idempotente, no falla)

Siguiente capítulo: **Interoperabilidad** (usa la navegación inferior).
