---
sidebar_position: 7
title: 'Error Handling'
description: 'try/catch, error types, propagation, and best practices'
---

# Error handling

> ⚠️ **Experimental in 0.8.x** — Structured error handling (`intentar`/`rescatar`) is under development. Coverage varies across engines.

## `intentar` / `rescatar`

### Basic syntax

```bsk
funcion dividir(a: real, b: real) -> real {
  si b == 0.0 {
    error "División por cero"
  }
  retornar a / b
}

intentar {
  sea resultado = dividir(10.0, 0.0)
  mostrar "Resultado: " + texto(resultado)
} rescatar e {
  mostrar "Error: " + e.mensaje
}
# => Error: División por cero
```

### Error object structure

```bsk
tipo Error = {
  tipo: texto,        # Category: "Runtime", "IO", "Parse", "Type", "FFI", "Concurrency"
  mensaje: texto,     # Human-readable description
  archivo: texto?,    # Source file (if available)
  linea: entero?,     # Source line
  columna: entero?,   # Source column
  causa: Error?       # Chained error
}
```

### Multiple `rescatar` clauses

```bsk
intentar {
  operacion_riesgosa()
} rescatar e si e.tipo == "IO" {
  mostrar "Error de E/S: " + e.mensaje
  # Specific handling: retry, log, etc.
} rescatar e si e.tipo == "Parse" {
  mostrar "Error de análisis: " + e.mensaje
} rescatar e {
  # Generic catch (always last)
  mostrar "Error inesperado: " + e.mensaje
  # Optional: rethrow
  error e
}
```

### `finalmente` clause (experimental)

```bsk
var archivo = abrir("datos.txt", "leer")
intentar {
  sea contenido = leer_linea(archivo)
  procesar(contenido)
} rescatar e {
  mostrar "Error: " + e.mensaje
} finalmente {
  cerrar(archivo)  # Always executes
}
```

## `error` function — Throw errors

```bsk
funcion validar_edad(edad: entero) -> entero {
  si edad < 0 {
    error "Edad no puede ser negativa"
  }
  si edad > 150 {
    error "Edad fuera de rango razonable"
  }
  retornar edad
}
```

## Predefined error types

| Type | When it occurs | Example |
|------|----------------|---------|
| `"Runtime"` | Runtime errors | Division by zero, index out of range |
| `"IO"` | File/network operations | File not found, permission denied |
| `"Parse"` | Parsing errors | Invalid syntax, unexpected type |
| `"Type"` | Type errors | Failed conversion, mismatch |
| `"FFI"` | External C calls | Symbol not found, invalid signature |
| `"Concurrency"` | Tasks/channels | Closed channel, task panic |
| `"User"` | Custom `error` | Business validations |

## Error propagation

### Rethrow a caught error

```bsk
funcion leer_config(ruta: texto) -> Config {
  intentar {
    var archivo = abrir(ruta, "leer")
    sea contenido = leer_todo(archivo)
    cerrar(archivo)
    retornar parsear_config(contenido)
  } rescatar e {
    # Enrich and rethrow
    error {
      tipo: e.tipo,
      mensaje: "Error leyendo config '" + ruta + "': " + e.mensaje,
      causa: e
    }
  }
}
```

### `Resultado` pattern (experimental)

```bsk
tipo Resultado<T, E> =
  | Exito { valor: T }
  | Fallo { error: E }

funcion dividir_seguro(a: real, b: real) -> Resultado<real, Error> {
  si b == 0.0 {
    retornar Fallo { error: { tipo: "Runtime", mensaje: "División por cero" } }
  }
  retornar Exito { valor: a / b }
}

# Usage
coincidir dividir_seguro(10.0, 2.0) {
  caso Exito { valor } => mostrar "Resultado: " + texto(valor)
  caso Fallo { error } => mostrar "Error: " + error.mensaje
}
```

## Errors in concurrency (experimental)

```bsk
funcion trabajo_fallible() -> entero {
  error "Fallo en tarea"
}

sea tarea = iniciar_tarea(funcion() {
  trabajo_fallible()
})

intentar {
  sea resultado = esperar_tarea(tarea)
  mostrar resultado
} rescatar e {
  mostrar "Tarea falló: " + e.mensaje
  # e.tipo == "Concurrency"
}
```

## Best practices

1. **Use `intentar`/`rescatar`** for operations that may fail (I/O, FFI, parsing)
2. **Specific error types** — Categorize with `tipo` for granular handling
3. **Enrich errors** — Add context when rethrowing (`causa`)
4. **Avoid empty generic `rescatar`** — Always log or handle
5. **`finalmente` for cleanup** — Files, connections, locks
6. **Validate early** — `si invalido { error ... }` at the start of functions

## Current status

| Feature | Status | VM engine | Tree-Walk | Native | WASM |
|---------|--------|-----------|-----------|--------|------|
| `intentar`/`rescatar` | ⚠️ Exp | ✅ | ✅ | ❌ | ❌ |
| Multiple `rescatar` | ⚠️ Exp | ✅ | Partial | ❌ | ❌ |
| `finalmente` | ⚠️ Exp | ✅ | Partial | ❌ | ❌ |
| Custom `error` | ⚠️ Exp | ✅ | ✅ | ❌ | ❌ |
| `Resultado` type | ⚠️ Exp | ✅ | Partial | ❌ | ❌ |
| Concurrency errors | ⚠️ Exp | ✅ | Partial | ❌ | ❌ |
