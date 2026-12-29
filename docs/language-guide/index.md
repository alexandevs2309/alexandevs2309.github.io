---
sidebar_position: 1
title: 'Introducción'
description: 'Visión general de la guía del lenguaje BASILISCO 0.8.2: estructura, estado de características y cómo leer la documentación.'
---

# Guía del lenguaje

Esta guía cubre las características principales de BASILISCO organizadas por tema. Cada sección explica la sintaxis, la semántica observable, las limitaciones conocidas y las mejores prácticas con ejemplos en BASILISCO.

La referencia corresponde a la línea **0.8.2** del lenguaje. Cuando una característica no es estable, se indica explícitamente.

> **Guía vs referencia:** esta sección es didáctica (paso a paso). Para el contrato exacto por tema (firmas, límites, soporte por backend), usa la **Referencia** (Tipos, Biblioteca estándar, Concurrencia, FFI, CLI, Ejecución, etc.).

## Qué cubre BASILISCO 0.8.2

BASILISCO 0.8.2 es un lenguaje en español con estos pilares prácticos:

- **Sintaxis canónica en `.bsk`**: archivos fuente con extensión `.bsk`.
- **Motor por defecto VM (MIR)**: es el camino de ejecución principal.
- **Tree-Walk como fallback**: útil para compatibilidad y diagnóstico, pero no es el objetivo principal de optimización.
- **Tipos numéricos precisos**: `entero` de 64 bits, `decimal` exacto de escala 9 y `real` binario IEEE-754 (`f64`).
- **Modelo de características por niveles**: hay un núcleo estable (Perfil v0.4) y varias áreas experimentales en 0.8.x.

## Estructura de la guía

| Sección | Temas principales | Estado en 0.8.2 |
|---------|-------------------|-----------------|
| [Sintaxis básica](./syntax-basics.md) | Palabras clave, identificadores, comentarios, literales, operadores, bloques | ✅ Núcleo estable |
| [Variables y tipos](./variables-types.md) | `sea`/`var`/`const`, inferencia, mutabilidad, tipos primitivos, conversiones | ✅ Núcleo estable |
| [Control de flujo](./control-flow.md) | `si`/`sino`, `mientras`, `retornar`; `para cada`, rangos, `coincidir`, `intentar/rescatar` | Parcial (mezcla estable + experimental) |
| [Funciones](./functions.md) | Declaración, parámetros, retorno, orden superior, closures, recursión | ✅ Base estable / cierres y extras experimentales |
| [Colecciones](./collections.md) | Arreglos de tamaño fijo, listas dinámicas, operaciones e iteración | ⚠️ Experimental |
| [Módulos](./modules.md) | `usar`, `publico`, manifiesto `basilisco.toml`, lockfile, ciclos | ✅ Base estable |
| [Manejo de errores](./error-handling.md) | `error`, `intentar`/`rescatar`, propagación, patrones | ⚠️ Experimental |
| [Concurrencia](./concurrency.md) | Tareas y canales FIFO, patrones, limitaciones | ⚠️ Experimental |
| [FFI](./ffi.md) | ABI C, carga/llamada/descarga, mapeo de tipos, seguridad | ⚠️ Experimental |
| [Avanzado](./advanced.md) | Structs, enums/ADTs, genéricos, traits, pattern matching | ⚠️ Experimental |

## Convenciones usadas en la guía

- **Código en BASILISCO**: los ejemplos están escritos como bloques `.bsk`.
- **Salida esperada**: cuando aplica, se muestra como comentario con `# => ...`.
- **Etiquetas de estado**:
  - `✅ Estable`: forma parte del núcleo usable con expectativas de estabilidad (Perfil v0.4).
  - `⚠️ Experimental`: disponible en 0.8.x, pero con cobertura y comportamiento que pueden variar entre motores o cambiar.
  - `❌ No disponible / no certificado`: no está soportado o no debe asumirse como listo para uso productivo.
- **Motores**: cuando una característica depende del motor, se menciona explícitamente (VM, Tree-Walk, Nativo, WASM).

## Ejemplo completo (núcleo estable)

```bsk
# factorial.bsk
funcion factorial(n: entero) -> entero {
  si n <= 1 {
    retornar 1
  }
  retornar n * factorial(n - 1)
}

funcion main() {
  sea i = 1
  mientras i <= 6 {
    mostrar factorial(i)
    i = i + 1
  }
}

main()
# => 1
# => 2
# => 6
# => 24
# => 120
# => 720
```

Este ejemplo usa solo características del núcleo: funciones, `sea`, `si/sino`, `mientras`, enteros y `mostrar`.

## Estado por característica (resumen)

### Estable (Perfil v0.4)

- Sintaxis básica, comentarios, literales y operadores principales.
- Variables con `sea`/`var`/`const` y tipos primitivos `entero`, `texto`, `real`, `booleano`, `nulo`.
- Funciones con parámetros y retorno tipado.
- Control de flujo básico: `si` / `sino` / `sino si`, `mientras`, `retornar`.
- Módulos e imports básicos (`usar`, `publico`) y manifiesto `basilisco.toml`.
- CLI y flujo de ejecución base.

### Experimental (0.8.x)

- `para cada`, rangos, `romper` / `continuar`.
- `intentar` / `rescatar` y manejo estructurado de errores.
- Colecciones tipadas (`arreglo<T, N>`, `lista<T>`) y métodos asociados.
- `coincidir` (pattern matching), structs, enums/ADTs, genéricos y traits.
- Concurrencia: `iniciar_tarea`, `esperar_tarea`, `crear_canal`, `enviar`, `recibir`, `cerrar_canal`.
- FFI (ABI C) con escalares y texto.
- Backends nativo y WASM (con restricciones).

### No certificado / fuera de alcance actual

- Cancelación o timeout de tareas.
- `select` sobre múltiples canales.
- FFI avanzado: callbacks, structs C, variádicos, punteros opacos arbitrarios, buffers crudos, sandbox.
- Uso de FFI desde backends nativo/WASM (rechazado).
- Registro público productivo.

## Notas importantes de realidad 0.8.2

- **VM por defecto, Tree-Walk fallback**: si documentas comportamiento, asume VM como referencia principal.
- **`decimal` exacto, `real` binario**: `0.1 + 0.2` (decimal) da `0.3`; `0.1e0 + 0.2e0` (real) da `0.30000000000000004`.
- **Concurrencia limitada**: sin cancelación forzosa ni timeout en `esperar_tarea` (next añade marca de cancelación y timeout en `recibir`); diseña tareas que terminen y canales con protocolo claro.
- **FFI mínimo y no seguro por sandbox**: solo ABI C con tipos escalares/texto soportados por el puente.
- **Backends nativo/WASM**: experimentales y con rechazos explícitos para FFI y concurrencia.

## Cómo leer esta guía

1. **Si estás empezando**: sigue el orden de la tabla, desde [Sintaxis básica](./syntax-basics.md).
2. **Si ya programas en otro lenguaje**: lee [Variables y tipos](./variables-types.md), [Funciones](./functions.md) y [Módulos](./modules.md), luego salta a lo que necesites.
3. **Si buscas una capacidad concreta**: usa la tabla de estado para confirmar si es estable o experimental antes de adoptarla.
4. **Si necesitas referencia puntual**: complementa con la [Referencia de sintaxis](/docs/syntax-reference/).

## Relación con otras secciones

- [Primeros pasos](/docs/getting-started/): instalación y primer proyecto.
- [Referencia de sintaxis](/docs/syntax-reference/): detalle puntual de palabras clave, operadores y literales.
- [Tipos](/docs/types/): descripción de tipos y estado.
- [Standard Library](/docs/standard-library/): API disponible por módulo.
- [Solución de problemas](/docs/troubleshooting/): errores comunes y diagnóstico.