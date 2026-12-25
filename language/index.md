---
title: 'El lenguaje BASILISCO'
description: 'Filosofía, sintaxis española, sistema de tipos, concurrencia, FFI y arquitectura de ejecución de BASILISCO 0.8.1'
---

# El lenguaje BASILISCO

BASILISCO es un lenguaje de programación open source **en español**: escribes `funcion`, `sea`, `si`, `mientras` y `mostrar`, y el programa hace lo que lees. Esta sección describe el lenguaje por piezas (sintaxis, tipos, variables, funciones…); el mapa técnico de ejecución está en [Ejecución](/language/execution/).

> **Versión documentada:** 0.8.1 · **Perfil garantizado:** v0.4 (subconjunto acotado) · **Estado general:** 0.x en desarrollo activo.

## Mapa de secciones

| Sección | Estable (v0.4) | Experimental (0.8.x) |
|---------|----------------|----------------------|
| [Filosofía](/language/philosophy/) | Sintaxis española, toolchain propio | — |
| [Sintaxis española](/language/spanish-syntax/) | Palabras clave, literales | `para cada` completo |
| [Sistema de tipos](/language/type-system/) | Primitivos e inferencia | Genéricos, ADTs, traits |
| [Variables](/language/variables/) | `sea`/`var`/`const` | — |
| [Funciones](/language/functions/) | Firmas y recursión | Closures completos |
| [Control de flujo](/language/control-flow/) | `si`, `mientras` | `coincidir`, rangos |
| [Colecciones](/language/collections/) | Literales e indexación | API completa de listas |
| [Errores](/language/error-handling/) | Diagnósticos con ubicación | `intentar`/`rescatar` |
| [Módulos](/language/modules-lang/) | `usar`, `publico`, lockfile | Registro remoto público |
| [Concurrencia](/language/concurrency-lang/) | — | Tareas y canales |
| [FFI](/language/ffi-lang/) | — | ABI C (escalares/texto) |
| [Ejecución](/language/execution/) | VM + Tree-Walk | Nativo / WASM |

## Ejemplo canónico verificado

```bsk
funcion promedio(notas) {
  sea suma = 0
  sea cuenta = 0
  sea i = 0
  mientras i < longitud(notas) {
    suma = suma + notas[i]
    cuenta = cuenta + 1
    i = i + 1
  }
  retornar suma / cuenta
}
mostrar promedio([8, 6, 10, 8])
```

La salida es `8` (verificado en 0.8.1). Usa solo construcciones estables del perfil v0.4: `mientras`, índices y `longitud`.
