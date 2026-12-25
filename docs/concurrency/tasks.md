---
sidebar_position: 2
title: 'Tareas'
description: 'Creación y espera de tareas en BASILISCO 0.8.1 con iniciar_tarea y esperar_tarea, incluyendo propagación de errores'
---

# Tareas

> **Estado:** Experimental (0.8.x)

Una tarea es una ejecución en segundo plano de una función. En BASILISCO 0.8.1 se crean con `iniciar_tarea` y se sincronizan con `esperar_tarea`.

## Conceptos clave

- **`iniciar_tarea(funcion)`**: inicia la ejecución de una función como tarea.
- **`esperar_tarea(tarea)`**: bloquea hasta obtener el resultado de la tarea.
- **Propagación de errores**: si la tarea falla, el error se propaga al esperar.
- **Cancelación cooperativa (next)**: `cancelar_tarea(tarea)` marca la tarea; no mata el hilo ni hay puntos de cancelación en bucles. En 0.8.1 no existe.
- **Sin timeout en `esperar_tarea`**: sigue sin aceptar timeout (el timeout de `recibir` es de canales).

## Crear una tarea

```bsk
sea t = iniciar_tarea(funcion() {
  retornar 1 + 2
})
```

`iniciar_tarea` recibe una función a ejecutar. El valor retornado se guarda como resultado de la tarea.

## Esperar una tarea

```bsk
sea t = iniciar_tarea(funcion() { retornar 1 + 2 })
mostrar esperar_tarea(t)   # 3
```

`esperar_tarea` devuelve el resultado producido por la función de la tarea.

## Propagación de errores

Si el código dentro de la tarea produce un error, ese error se observa al esperar la tarea:

```bsk
sea t = iniciar_tarea(funcion() {
  # código que falla
  retornar 1 / 0
})

# El error se propaga aquí:
sea resultado = esperar_tarea(t)
```

Esto permite centralizar el manejo de fallos en el punto de sincronización.

## Patrón: trabajo en segundo plano + resultado

```bsk
funcion calcular() {
  retornar 40 + 2
}

sea tarea = iniciar_tarea(funcion() {
  retornar calcular()
})

# ... otro trabajo en el hilo principal ...
mostrar esperar_tarea(tarea)  # 42
```

## Patrón: tarea que se comunica por canal

Las tareas suelen combinarse con canales para enviar resultados parciales o coordinarse:

```bsk
sea c = crear_canal()

sea t = iniciar_tarea(funcion() {
  enviar(c, "trabajando")
  enviar(c, "terminado")
  cerrar_canal(c)
  retornar verdadero
})

mostrar recibir(c)         # trabajando
mostrar recibir(c)         # terminado
mostrar esperar_tarea(t)   # verdadero
```

## Qué no soporta el modelo de tareas

- **Cancelación**: no puedes pedir a una tarea que se detenga.
- **Timeout**: no puedes limitar cuánto espera `esperar_tarea`.
- **Prioridades/planificación configurable**: no forma parte del subconjunto documentado.
- **Select sobre múltiples tareas/canales**: no disponible.

Estas ausencias son parte del diseño experimental actual; diseña tu código asumiéndolas.

## Buenas prácticas

- Espera siempre las tareas cuyo resultado o error te importe.
- Usa canales para señalizar progreso o datos, y `esperar_tarea` para la finalización.
- Diseña funciones de tarea con salidas claras (valor de retorno o error).
- Evita depender de cancelación implícita: estructura el flujo para que termine por sí mismo (o marca la tarea con `cancelar_tarea` en next).

## Limitaciones y estado

- **Experimental (0.8.x, fase 10 aprobada)**.
- **Paridad TW↔VM** en el subconjunto soportado.
- **Backends nativo/WASM**: rechazan concurrencia.

## Errores comunes

- **Olvidar `esperar_tarea`**: puedes perder el resultado o no observar un error.
- **Asumir cancelación forzosa**: no existe ni en next; `cancelar_tarea` solo marca, y sin puntos de cancelación en bucles una tarea larga puede no detenerse.
- **Asumir timeout en `esperar_tarea`**: esperará hasta que la tarea termine (el timeout es de `recibir`, en next).
- **Lanzar tareas sin coordinación**: usa canales/cierre para coordinar productores y consumidores.

## Ver también

- [Canales](./channels.md)
- [Sincronización](./synchronization.md)
- [Limitaciones](./limitations.md)
