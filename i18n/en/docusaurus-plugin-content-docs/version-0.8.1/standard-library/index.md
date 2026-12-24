---
sidebar_position: 1
title: 'Standard library'
description: 'Honest, detailed overview of the BASILISCO 0.8.1 standard library: what exists, status by area, and how to use it safely'
---

# Standard library

> **Status:** Experimental (0.8.x) · growing

The BASILISCO 0.8.1 standard library covers a **small but real** set of prototype capabilities. It does not try to match mature languages; instead it exposes built-in functions useful for the core and for experimentation.

What is available today is split across:

- **Console/output**: `mostrar`.
- **Console input (prototype)**: `leer`, `leer_entero`, `leer_decimal`, `leer_real`.
- **Text and conversion**: `texto`, `longitud`, `contiene`, `empieza_con`, `termina_con`, `es_vacio`, `mayusculas`, `minusculas`, `recortar`, `reemplazar`, `subcadena`, `dividir`, `unir`, `repetir`, `posicion`, `a_entero`, `a_decimal`, `a_real`.
- **Collections/utilities**: `longitud`, `agregar`, `eliminar`, `invertir`, `ordenar`, `map`, `filtrar`, `reducir`, `posicion` (depending on type/context).
- **Files (prototype)**: `abrir`, `escribir_linea`, `leer_linea`, `leer_todo`, `escribir`, `cerrar`, `fin_de_archivo`, `existe_archivo`, `leer_archivo`, `escribir_archivo`.
- **Math**: `abs`, `max`, `min`, `raiz`, `potencia`, `redondear`, `piso`, `techo` (and the `real` decimal model).
- **Concurrency (experimental)**: `iniciar_tarea`, `esperar_tarea`, `crear_canal`, `enviar`, `recibir`, `cerrar_canal`.
- **C FFI (experimental)**: `cargar_ffi`, `llamar_ffi`, `descargar_ffi`.
- **JSON/HTTP/date (prototype, build-dependent)**: functions like `json_*`, `http_*`, `ahora/fecha_actual/formatear_fecha` exist in the runtime; maturity may vary.

> **Honesty note:** a name existing in the runtime does not mean a stable API. The safest reference is the `nexo` source + tests on your installed version.

## Principles

- **Explicit:** a small clear capability is better than a broad unstable API.
- **No hidden magic:** no behavior is documented unless supported by the repo/prototype.
- **Controlled evolution:** areas marked experimental may change.

## Status by area

| Area | Status | What to expect |
|------|--------|----------------|
| Console / mostrar | Usable core | Basic output with `mostrar`. |
| Console input | Experimental | `leer*` available in prototype; environment-dependent. |
| Text/conversion | Usable prototype | Common built-ins available; edge details should be validated. |
| Collections | Prototype | Basic/functional operations available; not a full collections stdlib. |
| Files | Experimental | File API/path shortcuts available in prototype. |
| Math/decimal | Partly stable | Documented `real` decimal model; math built-ins available. |
| Concurrency | Experimental | Runtime functions, not final certified semantics. |
| FFI (C) | Experimental / fragile | Minimal C bridge; see limits. |
| JSON/HTTP/date | Experimental | Present in prototype; validate per version/use case. |

## Using the stdlib safely

```bsk
mostrar "hello"
mostrar longitud("hello")
mostrar mayusculas("basilisco")
```

```bsk
# Files (prototype)
escribir_archivo("note.txt", "hello")
si existe_archivo("note.txt") {
  mostrar leer_archivo("note.txt")
}
```

## If you need something not listed here

1. Check whether the language already solves it with syntax/built-ins.
2. Check `std/` modules in the repo (if they fit your workflow).
3. For existing C functions, evaluate [FFI](./ffi.md) (experimental).
4. If it doesn't exist, treat it as a current limitation and report/propose it.

## Pages in this section

- [Input/Output](./io.md)
- [Text](./text.md)
- [Math and decimals](./math.md)
- [Collections](./collections.md)
- [Concurrency (vision)](./concurrency.md)
- [FFI (vision)](./ffi.md)
