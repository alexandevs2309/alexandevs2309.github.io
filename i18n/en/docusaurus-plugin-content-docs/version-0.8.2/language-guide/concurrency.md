---
sidebar_position: 8
title: 'Concurrency'
description: 'Tasks, FIFO channels, patterns, and limitations'
---

# Concurrency

> ⚠️ **Experimental in 0.8.x** — Task-based concurrency and FIFO channels. No forced cancellation; `esperar_tarea` has no timeout (next adds cooperative cancellation and a `recibir` timeout). TW/VM parity on the supported subset.

## Concurrency model

BASILISCO uses **lightweight tasks** (green threads) and **FIFO channels** for message-passing communication (CSP-style).

```
┌─────────────┐     crear_canal      ┌─────────────┐
│  Task A     │ ──────────────────▶  │  Channel    │
│  (producer) │                      │  (buffer)   │
└─────────────┘                      └──────┬──────┘
                                            │
                                            ▼
┌─────────────┐     esperar_tarea    ┌─────────────┐
│  Task B     │ ◀──────────────────  │  Channel    │
│  (consumer) │                      │  (buffer)   │
└─────────────┘                      └─────────────┘
```

## Tasks

### `iniciar_tarea` — Start a task

```bsk
funcion trabajo_pesado(n: entero) -> entero {
  sea resultado = 0
  para cada i en 1..=n {
    resultado = resultado + i * i
  }
  retornar resultado
}

# Start task in the background
sea tarea = iniciar_tarea(funcion() {
  retornar trabajo_pesado(10000)
})

# Main code continues...
mostrar "Tarea iniciada, trabajando..."

# Wait for result (blocks until it finishes)
sea resultado = esperar_tarea(tarea)
mostrar "Resultado: " + texto(resultado)
```

### `esperar_tarea` — Wait for completion

```bsk
sea t1 = iniciar_tarea(funcion() { retornar 1 })
sea t2 = iniciar_tarea(funcion() { retornar 2 })
sea t3 = iniciar_tarea(funcion() { retornar 3 })

# Wait sequentially
mostrar esperar_tarea(t1)  # => 1
mostrar esperar_tarea(t2)  # => 2
mostrar esperar_tarea(t3)  # => 3
```

### Error propagation in tasks

```bsk
sea tarea = iniciar_tarea(funcion() {
  error "¡Fallo!"
})

intentar {
  sea r = esperar_tarea(tarea)
} rescatar e {
  mostrar "Tarea falló: " + e.mensaje  # => Tarea falló: ¡Fallo!
}
```

## FIFO channels

### `crear_canal` — Create a channel

```bsk
# Unbuffered channel (synchronous / rendezvous)
sea canal = crear_canal()

# Buffered channel (asynchronous up to capacity)
sea canal_buffer = crear_canal(10)  # Capacity 10
```

### `enviar` / `recibir` — Communication

```bsk
sea canal = crear_canal(5)

# Producer
iniciar_tarea(funcion() {
  para cada i en 1..=5 {
    enviar(canal, i * 10)
  }
  cerrar_canal(canal)
})

# Consumer
mientras verdadero {
  coincidir recibir(canal) {
    caso valor: entero => mostrar "Recibido: " + texto(valor)
    caso _ => romper  # Channel closed
  }
}
# => Recibido: 10, 20, 30, 40, 50
```

### `cerrar_canal` — Close a channel

```bsk
sea canal = crear_canal()

iniciar_tarea(funcion() {
  enviar(canal, "mensaje 1")
  enviar(canal, "mensaje 2")
  cerrar_canal(canal)  # End signal
})

# The receiver detects closure when receiving a special value
mientras verdadero {
  sea msg = recibir(canal)
  # When the channel is closed and empty, receive blocks indefinitely
  # Recommended pattern: use a channel with a sentinel or a separate "done" channel
}
```

> **Note**: `cerrar_canal` is idempotent. Sending to a closed channel causes an error. Receiving from a closed and empty channel blocks (there is no `select`/`timeout`).

## Common patterns

### Worker pool

```bsk
funcion trabajador(id: entero, trabajos: canal, resultados: canal) {
  mientras verdadero {
    sea trabajo = recibir(trabajos)
    coincidir trabajo {
      caso n: entero =>
        sea resultado = n * n
        enviar(resultados, { id, entrada: n, salida: resultado })
      caso _ => romper
    }
  }
}

sea trabajos = crear_canal(100)
sea resultados = crear_canal(100)

# Start 4 workers
para cada i en 1..=4 {
  iniciar_tarea(funcion() { trabajador(i, trabajos, resultados) })
}

# Send jobs
para cada n en 1..=20 {
  enviar(trabajos, n)
}
cerrar_canal(trabajos)

# Collect results
para cada _ en 1..=20 {
  sea r = recibir(resultados)
  mostrar "Worker " + texto(r.id) + ": " + texto(r.entrada) + "² = " + texto(r.salida)
}
```

### Pipeline

```bsk
funcion etapa1(entrada: canal, salida: canal) {
  para cada i en 1..=10 {
    enviar(salida, i * 2)
  }
  cerrar_canal(salida)
}

funcion etapa2(entrada: canal, salida: canal) {
  mientras verdadero {
    sea val = recibir(entrada)
    coincidir val {
      caso n: entero => enviar(salida, n + 1)
      caso _ => { cerrar_canal(salida); romper }
    }
  }
}

sea c1 = crear_canal()
sea c2 = crear_canal()
sea c3 = crear_canal()

iniciar_tarea(funcion() { etapa1(c1, c2) })
iniciar_tarea(funcion() { etapa2(c2, c3) })

mientras verdadero {
  sea val = recibir(c3)
  coincidir val {
    caso n: entero => mostrar n
    caso _ => romper
  }
}
# => 3, 5, 7, 9, 11, 13, 15, 17, 19, 21
```

### Fan-out / Fan-in

```bsk
# Fan-out: distribute work to multiple consumers
# Fan-in: combine results from multiple producers into one channel
```

## Known limitations

| Limitation | Description | Workaround |
|------------|-------------|------------|
| **No forced cancellation** | `cancelar_tarea` (next) only marks the task; no timeout on `esperar_tarea` | Design tasks to finish quickly |
| **No `select`** | Cannot multiplex multiple channels | Use a single channel with an enum/tagged union |
| **No bounded channels with backpressure** | Full buffer blocks the sender | Size buffers appropriately |
| **No task priority** | All tasks are equal | Separate into processes if needed |
| **Closed + empty channel = block** | `recibir` blocks indefinitely | Send a sentinel (`nulo` or `Fin` enum) before closing |

## Engine parity

| Feature | VM (MIR) | Tree-Walk | Native | WASM |
|---------|----------|-----------|--------|------|
| `iniciar_tarea` | ✅ | ✅ | ❌ | ❌ |
| `esperar_tarea` | ✅ | ✅ | ❌ | ❌ |
| `crear_canal` | ✅ | ✅ | ❌ | ❌ |
| `enviar`/`recibir` | ✅ | ✅ | ❌ | ❌ |
| `cerrar_canal` | ✅ | ✅ | ❌ | ❌ |
| TW↔VM parity | ✅ | ✅ | N/A | N/A |

> Native and WASM backends **reject concurrency** (BAS-7124).
