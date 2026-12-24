---
sidebar_position: 9
title: 'FFI (Interoperability)'
description: 'C ABI, type mapping, safety, and limitations'
---

# FFI — Interoperability with C

> ⚠️ **Experimental in 0.8.x** — C ABI bridge with scalars and text. No callbacks, C structs, variadics, opaque pointers, raw buffers, or sandbox. Native/WASM backends reject FFI (BAS-7124).

## Overview

BASILISCO provides a **C ABI bridge** to call functions from native libraries (.so/.dll/.dylib).

```
BASILISCO          FFI Bridge          C Library
┌─────────┐       ┌─────────┐         ┌─────────┐
│ llamar_ffi │──────▶│  C ABI  │──────▶│  libfoo │
└─────────┘       └─────────┘         └─────────┘
```

## FFI functions

### `cargar_ffi` — Load a library

```bsk
# Loads a shared library
# Returns a handle (integer) or error
sea handle = cargar_ffi("m")           # libm.so / msvcrt.dll / libm.dylib
sea handle2 = cargar_ffi("./mi_lib.so") # Relative path
```

### `llamar_ffi` — Call a function

```bsk
# Signature: llamar_ffi(handle, "function_name", [args...], "return_type")
# Supported types: "entero", "real", "texto", "puntero", "vacio"

# Example: sqrt from libm
sea handle = cargar_ffi("m")
sea raiz = llamar_ffi(handle, "sqrt", [64.0], "real")
mostrar raiz  # => 8.0

# Example: strlen
sea handle = cargar_ffi("c")
sea len = llamar_ffi(handle, "strlen", ["Hola BASILISCO"], "entero")
mostrar len  # => 15
```

### `descargar_ffi` — Unload a library

```bsk
sea handle = cargar_ffi("m")
# ... use handle ...
descargar_ffi(handle)  # Frees resources
```

## Type mapping

| BASILISCO | C (ABI) | Notes |
|-----------|---------|-------|
| `entero` | `int64_t` | 64-bit signed |
| `real` | `double` | IEEE-754 double |
| `texto` | `const char*` | UTF-8, null-terminated |
| `puntero` | `void*` | Opaque, pass/receive only |
| `vacio` | `void` | Return only |

## Complete examples

### Math (libm)

```bsk
sea m = cargar_ffi("m")

funcion seno(x: real) -> real {
  retornar llamar_ffi(m, "sin", [x], "real")
}

funcion coseno(x: real) -> real {
  retornar llamar_ffi(m, "cos", [x], "real")
}

funcion potencia(base: real, exp: real) -> real {
  retornar llamar_ffi(m, "pow", [base, exp], "real")
}

mostrar seno(3.14159 / 2)      # => 1.0
mostrar potencia(2.0, 10.0)    # => 1024.0

descargar_ffi(m)
```

### String manipulation (libc)

```bsk
sea c = cargar_ffi("c")

funcion longitud(s: texto) -> entero {
  retornar llamar_ffi(c, "strlen", [s], "entero")
}

funcion copiar(destino: texto, origen: texto) -> texto {
  # Note: strcpy modifies buffer, advanced usage
  llamar_ffi(c, "strcpy", [destino, origen], "vacio")
  retornar destino
}

mostrar longitud("BASILISCO")  # => 9

descargar_ffi(c)
```

### Custom library

```c
// mi_lib.c
#include <stdint.h>

int64_t sumar(int64_t a, int64_t b) {
    return a + b;
}

double dividir(double a, double b) {
    return b != 0.0 ? a / b : 0.0;
}

const char* saludar(const char* nombre) {
    static char buffer[256];
    snprintf(buffer, sizeof(buffer), "Hola, %s!", nombre);
    return buffer;
}
```

```bash
# Compile
# Linux/macOS: gcc -shared -o mi_lib.so mi_lib.c
# Windows: gcc -shared -o mi_lib.dll mi_lib.c
```

```bsk
sea lib = cargar_ffi("./mi_lib")

mostrar llamar_ffi(lib, "sumar", [10, 20], "entero")      # => 30
mostrar llamar_ffi(lib, "dividir", [7.0, 2.0], "real")    # => 3.5
mostrar llamar_ffi(lib, "saludar", ["BASILISCO"], "texto") # => "Hola, BASILISCO!"

descargar_ffi(lib)
```

## FFI error handling

FFI error codes (E1070-E1082):

| Code | Constant | Description |
|------|----------|-------------|
| E1070 | `FFI_LIB_NOT_FOUND` | Library not found |
| E1071 | `FFI_SYM_NOT_FOUND` | Symbol not found |
| E1072 | `FFI_INVALID_SIG` | Invalid signature |
| E1073 | `FFI_TYPE_MISMATCH` | Argument type mismatch |
| E1074 | `FFI_CALL_FAILED` | Call failure (segfault, etc.) |
| E1075 | `FFI_INVALID_HANDLE` | Invalid or already unloaded handle |
| E1076 | `FFI_UNSUPPORTED_TYPE` | Unsupported type |
| E1077 | `FFI_BUFFER_TOO_SMALL` | Buffer too small |
| E1078 | `FFI_NULL_POINTER` | Unexpected null pointer |
| E1079 | `FFI_ABI_MISMATCH` | ABI incompatibility |
| E1080 | `FFI_LIB_LOAD_FAILED` | Failed to load library |
| E1081 | `FFI_THREAD_UNSAFE` | Non-thread-safe operation |
| E1082 | `FFI_NOT_AVAILABLE` | FFI not available in this engine |

```bsk
intentar {
  sea handle = cargar_ffi("no_existe")
} rescatar e {
  si e.tipo == "FFI" {
    mostrar "Error FFI: " + e.mensaje  # E1070
  }
}
```

## Strict limitations

| Not supported | Reason |
|---------------|--------|
| **Callbacks** | Requires managed runtime, trampolines |
| **C structs** | Complex ABI layout, alignment, padding |
| **Variadics** (`...`) | Variable ABI, unsafe |
| **Opaque pointers** (own `void*`) | No lifecycle management |
| **Raw buffers** | No bounds checking, unsafe memory |
| **Sandbox** | FFI has full process access |
| **Native/WASM backends** | BAS-7124: reject FFI for safety |

## Best practices

1. **Safe wrappers** — Encapsulate FFI in BASILISCO modules with validation
2. **Check handles** — Always `intentar`/`rescatar` on `cargar_ffi`
3. **Unload at the end** — `descargar_ffi` in `finalmente` or on shutdown
4. **Document unsafety** — Mark FFI modules as `unsafe` in docs
5. **Test thoroughly** — FFI is a surface for memory bugs

## Current status

| Feature | VM | Tree-Walk | Native | WASM |
|---------|-----|-----------|--------|------|
| `cargar_ffi` | ✅ | ✅ | ❌ (BAS-7124) | ❌ (BAS-7124) |
| `llamar_ffi` (scalars) | ✅ | ✅ | ❌ | ❌ |
| `llamar_ffi` (text) | ✅ | ✅ | ❌ | ❌ |
| `descargar_ffi` | ✅ | ✅ | ❌ | ❌ |
| Callbacks | ❌ | ❌ | ❌ | ❌ |
| C structs | ❌ | ❌ | ❌ | ❌ |
