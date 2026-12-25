---
sidebar_position: 8
title: 'Manejo de errores'
description: 'Errores en BASILISCO 0.8.1: error, intentar/rescatar, propagación, patrones y limitaciones experimentales.'
---

# Manejo de errores

BASILISCO 0.8.1 distingue entre errores detectables antes de ejecutar (compilación/análisis) y errores que ocurren durante la ejecución. El manejo estructurado con `intentar`/`rescatar` es **experimental**.

> ⚠️ **Experimental en 0.8.x.** La cobertura de `intentar`/`rescatar`, `finalmente` y la forma detallada del objeto de error varía entre motores. La VM es la referencia principal.

## Panorama general

| Mecanismo | Uso | Estado |
|-----------|-----|--------|
| Validación con `si` + `retornar` | Prevenir estados inválidos | ✅ Estable |
| `error "mensaje"` | Señalar una falla en ejecución | Experimental/según motor (usar con cuidado) |
| `intentar` / `rescatar` | Capturar y manejar errores | ⚠️ Experimental |
| `finalmente` | Ejecutar limpieza | ⚠️ Experimental |

## Lanzar errores con `error`

Puedes señalar una condición inválida con `error`.

```bsk
funcion dividir(a: real, b: real) -> real {
  si b == 0.0 {
    error "División por cero"
  }
  retornar a / b
}
```

### Cuándo lanzar

- La función no puede cumplir su contrato.
- Continuar sería incorrecto o inseguro.
- La condición es excepcional (no el flujo normal).

### Cuándo no lanzar

- Para control de flujo esperado (por ejemplo, "no encontrado" puede ser un valor normal).
- Cuando una validación local puede resolverse con una rama normal.

## `intentar` / `rescatar`

### Sintaxis básica

```bsk
intentar {
  sea resultado = dividir(10.0, 0.0)
  mostrar resultado
} rescatar e {
  mostrar "Ocurrió un error"
  mostrar e
}
```

Flujo:

1. Se ejecuta el bloque `intentar`.
2. Si no hay error, se omite `rescatar`.
3. Si hay error, se ejecuta `rescatar` y el error queda disponible en `e`.

### Capturar para añadir contexto

```bsk
funcion cargar_numero(texto_num: texto) -> entero {
  intentar {
    retornar entero(texto_num)
  } rescatar e {
    error "No se pudo convertir '" + texto_num + "' a entero"
  }
}
```

> La forma de enriquecer/re-lanzar errores puede variar. Mantén el patrón simple y verifícalo en VM.

## Múltiples cláusulas `rescatar` (experimental)

Algunas implementaciones permiten filtrar por tipo/categoría.

```bsk
intentar {
  operacion_riesgosa()
} rescatar e si e.tipo == "IO" {
  mostrar "Error de E/S"
} rescatar e si e.tipo == "Parse" {
  mostrar "Error de análisis"
} rescatar e {
  mostrar "Error inesperado"
}
```

Recomendaciones:

- Deja el `rescatar` genérico al final.
- No captures errores que no sabes manejar.
- Si capturas para registrar, considera volver a lanzar.

## `finalmente` (experimental)

`finalmente` se usa para limpieza (cerrar archivos, liberar recursos).

```bsk
var archivo = abrir("datos.txt", "leer")
intentar {
  sea contenido = leer_linea(archivo)
  mostrar contenido
} rescatar e {
  mostrar "Error leyendo archivo"
} finalmente {
  cerrar(archivo)
}
```

> La disponibilidad de `finalmente` y de las APIs de archivo depende del contexto/motor. Verifica en tu entorno.

## Forma del error

En ejemplos de 0.8.x, un error puede exponerse como objeto con campos como:

```bsk
# Forma conceptual (experimental)
# {
#   tipo: texto,
#   mensaje: texto,
#   archivo: texto?,
#   linea: entero?,
#   columna: entero?,
#   causa: Error?
# }
```

Campos comunes:

| Campo | Significado |
|-------|-------------|
| `tipo` | Categoría del error |
| `mensaje` | Descripción legible |
| `archivo` / `linea` / `columna` | Ubicación (si está disponible) |
| `causa` | Error original encadenado (si existe) |

No dependas de que todos los campos estén siempre presentes en todos los motores.

## Categorías de error (orientativas)

| Tipo | Cuándo puede aparecer |
|------|-----------------------|
| `"Runtime"` | División por cero, índice fuera de rango, estado inválido |
| `"IO"` | Fallos de archivo/red |
| `"Parse"` | Entrada o sintaxis inválida al analizar |
| `"Type"` | Conversión o tipo incompatible |
| `"FFI"` | Fallos al cargar/llamar bibliotecas C |
| `"Concurrency"` | Fallos relacionados con tareas/canales |
| `"User"` | Errores lanzados explícitamente por el programa |

Estas categorías son útiles para manejo granular, pero el contrato exacto debe tratarse como experimental.

## Propagación de errores

Si no capturas un error, se propaga hacia arriba hasta que algún `rescatar` lo maneje o el programa termine con error.

```bsk
funcion paso_bajo() {
  error "falló"
}

funcion paso_medio() {
  paso_bajo()
}

funcion paso_alto() {
  intentar {
    paso_medio()
  } rescatar e {
    mostrar "capturado en paso_alto"
  }
}
```

Patrón recomendado:

- Captura en el borde donde puedes tomar una decisión (reintentar, informar, abortar con contexto).
- No captures en capas intermedias si solo vas a ocultar el error.

## Errores en concurrencia (experimental)

Las tareas pueden fallar y el error puede observarse al esperar su resultado.

```bsk
sea tarea = iniciar_tarea(funcion() {
  error "Fallo en tarea"
})

intentar {
  sea resultado = esperar_tarea(tarea)
  mostrar resultado
} rescatar e {
  mostrar "La tarea falló"
}
```

Ver [Concurrencia](./concurrency.md) para limitaciones (cancelación forzosa y timeout en `esperar_tarea` no disponibles).

## Patrón `Resultado` (experimental)

Como alternativa explícita, puedes modelar éxito/fallo con ADTs.

```bsk
tipo Resultado<T, E> =
  | Exito { valor: T }
  | Fallo { error: E }

funcion dividir_seguro(a: real, b: real) -> Resultado<real, texto> {
  si b == 0.0 {
    retornar Fallo { error: "División por cero" }
  }
  retornar Exito { valor: a / b }
}
```

Uso:

```bsk
coincidir dividir_seguro(10.0, 2.0) {
  caso Exito { valor } => mostrar valor
  caso Fallo { error } => mostrar error
}
```

Ventaja: el error forma parte del tipo de retorno. Costo: más verbosidad. Además, ADTs/`coincidir` son experimentales.

## Errores comunes

- **Capturar todo y silenciar**: oculta bugs reales.
- **Usar excepciones para flujo normal**: complica la lectura.
- **No validar entrada externa**: convierte errores tardíos en fallos confusos.
- **Asumir la misma forma de error en todos los motores**: 0.8.x aún es experimental.
- **Olvidar limpieza de recursos**: usa `finalmente` cuando esté disponible o estructura el código para cerrar recursos.

## Buenas prácticas

- Valida temprano (guard clauses).
- Mensajes de error claros y accionables.
- Captura en bordes (E/S, FFI, parsing, integración).
- Añade contexto al propagar.
- Prueba rutas de error, no solo el caso feliz.
- En código estable, prefiere patrones simples y compatibles con la VM.

## Estado por motor

| Característica | VM | Tree-Walk | Nativo | WASM |
|----------------|----|-----------|--------|------|
| `error` básico | ✅ | ✅ | Variable | Variable |
| `intentar` / `rescatar` | ✅ (experimental) | Parcial | ❌ | ❌ |
| Múltiples `rescatar` | Experimental | Parcial | ❌ | ❌ |
| `finalmente` | Experimental | Parcial | ❌ | ❌ |
| Errores de concurrencia | Experimental | Parcial | ❌ | ❌ |