---
sidebar_position: 9
title: 'Concurrencia'
description: 'Tareas y canales FIFO en BASILISCO 0.8.2: modelo, API, patrones y limitaciones experimentales.'
---

# Concurrencia

> **Referencia canónica:** ver [Concurrencia (referencia)](../concurrency/index.md) para la API exacta y límites por versión.


BASILISCO 0.8.2 ofrece un modelo de concurrencia **experimental** basado en tareas ligeras y canales FIFO. Está pensado para coordinación por paso de mensajes.

> ⚠️ **Experimental en 0.8.x.** Paridad VM/Tree-Walk en el subconjunto soportado. Los backends nativo y WASM rechazan concurrencia.

## Modelo mental

- **Tarea**: unidad de ejecución concurrente (`iniciar_tarea`).
- **Canal**: conducto FIFO para enviar y recibir valores (`crear_canal`, `enviar`, `recibir`).
- **Espera**: `esperar_tarea` bloquea hasta obtener el resultado de una tarea.

```text
Productor --enviar--> [ Canal FIFO ] --recibir--> Consumidor
```

No hay memoria compartida con sincronización explícita como primitiva principal en esta guía; el patrón recomendado es comunicar valores por canales.

## Tareas

### Crear una tarea

```bsk
funcion trabajo_pesado(n: entero) -> entero {
  sea i = 1
  sea resultado = 0
  mientras i <= n {
    resultado = resultado + (i * i)
    i = i + 1
  }
  retornar resultado
}

sea tarea = iniciar_tarea(funcion() {
  retornar trabajo_pesado(1000)
})

mostrar "Tarea iniciada"
sea resultado = esperar_tarea(tarea)
mostrar resultado
```

### `esperar_tarea`

`esperar_tarea(tarea)` devuelve el valor producido por la tarea. Si la tarea falla, el error se propaga al esperar (puede capturarse con `intentar/rescatar`).

```bsk
sea t1 = iniciar_tarea(funcion() { retornar 10 })
sea t2 = iniciar_tarea(funcion() { retornar 20 })

sea a = esperar_tarea(t1)
sea b = esperar_tarea(t2)
mostrar a + b  # => 30
```

### Errores en tareas

```bsk
sea tarea = iniciar_tarea(funcion() {
  error "fallo en tarea"
})

intentar {
  sea r = esperar_tarea(tarea)
  mostrar r
} rescatar e {
  mostrar "La tarea falló"
}
```

## Canales FIFO

### Crear un canal

```bsk
# Canal sin buffer (rendez-vous)
sea canal = crear_canal()

# Canal con buffer (capacidad)
sea canal_buffer = crear_canal(10)
```

- **Sin buffer**: el envío y la recepción se coordinan directamente (rendez-vous).
- **Con buffer**: el canal puede almacenar valores hasta su capacidad.

### Enviar y recibir

```bsk
sea canal = crear_canal(2)

iniciar_tarea(funcion() {
  enviar(canal, 10)
  enviar(canal, 20)
  cerrar_canal(canal)
})

sea a = recibir(canal)
sea b = recibir(canal)
mostrar a
mostrar b
# => 10
# => 20
```

### Cerrar un canal

```bsk
sea canal = crear_canal()
cerrar_canal(canal)
```

Semántica importante (0.8.2):

- `cerrar_canal` es idempotente (cerrar dos veces no debería ser un problema).
- Enviar a un canal cerrado es un error.
- Recibir de un canal cerrado y vacío bloquea en el modelo actual (no hay `select`; el timeout de `recibir` solo existe en next). Por eso hay que diseñar un protocolo de fin claro.

> **Limitación práctica:** como no existe `select` y el timeout de `esperar_tarea` tampoco, evita diseños donde un consumidor pueda quedar esperando indefinidamente un canal cerrado/vacío (en next, `recibir` con timeout ayuda, pero no sustituye un protocolo de cierre).

## Patrón: productor / consumidor

```bsk
sea canal = crear_canal(5)

# Productor
iniciar_tarea(funcion() {
  sea i = 1
  mientras i <= 5 {
    enviar(canal, i * 10)
    i = i + 1
  }
  # Enviar un valor centinela como protocolo de fin
  enviar(canal, -1)
})

# Consumidor
mientras verdadero {
  sea valor = recibir(canal)
  si valor == -1 {
    romper
  }
  mostrar valor
}
```

Nota: este patrón usa `romper` y `mientras verdadero`; `romper` es experimental. Adáptalo a tu contexto.

## Patrón: pool de trabajadores

```bsk
funcion trabajador(id: entero, trabajos: canal, resultados: canal) {
  mientras verdadero {
    sea trabajo = recibir(trabajos)
    si trabajo == -1 {
      enviar(resultados, -1)
      retornar nulo
    }
    sea resultado = trabajo * trabajo
    enviar(resultados, resultado)
  }
}

sea trabajos = crear_canal(20)
sea resultados = crear_canal(20)

# Lanzar 2 trabajadores
iniciar_tarea(funcion() { trabajador(1, trabajos, resultados) })
iniciar_tarea(funcion() { trabajador(2, trabajos, resultados) })

# Enviar trabajos
sea n = 1
mientras n <= 5 {
  enviar(trabajos, n)
  n = n + 1
}

# Señales de fin (una por trabajador)
enviar(trabajos, -1)
enviar(trabajos, -1)
```

Usa un protocolo de cierre explícito (centinelas, contador de terminación, etc.).

## Patrón: pipeline

Divide el trabajo en etapas conectadas por canales.

```bsk
sea entrada = crear_canal(10)
sea salida = crear_canal(10)

# Etapa 1: genera
iniciar_tarea(funcion() {
  sea i = 1
  mientras i <= 5 {
    enviar(entrada, i)
    i = i + 1
  }
  enviar(entrada, -1)
})

# Etapa 2: transforma
iniciar_tarea(funcion() {
  mientras verdadero {
    sea v = recibir(entrada)
    si v == -1 {
      enviar(salida, -1)
      retornar nulo
    }
    enviar(salida, v * 2)
  }
})

# Consumidor final
mientras verdadero {
  sea v = recibir(salida)
  si v == -1 {
    romper
  }
  mostrar v
}
# => 2 4 6 8 10
```

## Limitaciones conocidas (importante)

| Limitación | Impacto | Mitigación |
|------------|---------|------------|
| Sin cancelación forzosa | `cancelar_tarea` (next) solo marca: no puedes parar una tarea en bucle desde fuera | Diseña tareas cortas y cooperativas |
| Timeout limitado | `esperar_tarea` sin timeout; `recibir` con timeout solo en next | Usa protocolos de fin y evita bloqueos innecesarios |
| Sin `select` | No puedes esperar múltiples canales a la vez | Un canal por protocolo o multiplexar mensajes etiquetados |
| Cierre de canal con receptor bloqueado | `recibir` puede quedar bloqueado | Usar centinela antes de cerrar / diseñar protocolo |
| Sin prioridad de tareas | No hay scheduling por prioridad | Separar cargas fuera del runtime |

En 0.8.2 no hay API certificada de cancelación ni timeout. En next (en desarrollo) llegan la cancelación cooperativa y el timeout de `recibir`: no las uses como si estuvieran en la versión publicada.

## Paridad entre motores

| Característica | VM (MIR) | Tree-Walk | Nativo | WASM |
|----------------|----------|-----------|--------|------|
| `iniciar_tarea` | ✅ Experimental | ✅ Experimental | ❌ Rechazado | ❌ Rechazado |
| `esperar_tarea` | ✅ Experimental | ✅ Experimental | ❌ | ❌ |
| `crear_canal` | ✅ Experimental | ✅ Experimental | ❌ | ❌ |
| `enviar` / `recibir` | ✅ Experimental | ✅ Experimental | ❌ | ❌ |
| `cerrar_canal` | ✅ Experimental | ✅ Experimental | ❌ | ❌ |
| Paridad VM/TW | Objetivo en subconjunto soportado | Objetivo en subconjunto soportado | N/A | N/A |

## Errores comunes

- **Esperar de un canal sin protocolo de fin**: puede bloquear.
- **Olvidar esperar tareas**: pierdes resultados o errores.
- **Asumir cancelación forzosa o timeout en `esperar_tarea`**: no existe ni en next; el timeout es de `recibir`.
- **Usar concurrencia en nativo/WASM**: se rechaza.
- **Compartir estado mutable sin disciplina**: prefiere mensajes por canal.

## Buenas prácticas

- Mantén tareas pequeñas y con responsabilidad clara.
- Define el protocolo del canal (qué valores, qué significa fin).
- Usa buffer solo cuando lo necesites.
- Captura errores al `esperar_tarea`.
- Prueba en VM (referencia principal) y valida en Tree-Walk si lo necesitas.
- Si el problema no requiere concurrencia, usa código secuencial (más simple y estable).