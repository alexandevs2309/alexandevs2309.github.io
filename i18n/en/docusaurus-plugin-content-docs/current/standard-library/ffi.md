---
sidebar_position: 7
title: 'FFI (stdlib)'
description: 'BASILISCO 0.8.1 C FFI bridge: cargar_ffi, llamar_ffi, descargar_ffi, supported types, E1070-E1082 errors, and limitations'
---

# FFI (stdlib)

> **Status:** Experimental (0.8.x, phase 11 approved). Not guaranteed.

BASILISCO's FFI (Foreign Function Interface) lets you load shared C libraries and call functions from BASILISCO code. In 0.8.1 the surface is intentionally small: scalars and text, no callbacks and no C structs.

## Available API

| Function | Documented form | Purpose |
|----------|-----------------|---------|
| `cargar_ffi` | `cargar_ffi(name_or_path)` | Loads a shared library and returns a handle. |
| `llamar_ffi` | `llamar_ffi(handle, "function_name", [args...], "return_type")` | Calls a C function. |
| `descargar_ffi` | `descargar_ffi(handle)` | Unloads/frees the library. |

## Supported types (documented mapping)

| BASILISCO | C (ABI) | Notes |
|-----------|---------|-------|
| `entero` | `int64_t` | 64-bit signed integer. |
| `real` | `double` | IEEE-754 double at the FFI boundary. |
| `texto` | `const char*` | UTF-8, null-terminated. |
| `puntero` | `void*` | Opaque, pass/receive only. |
| `vacio` | `void` | Return type only. |

## Minimal example (Linux)

Example C library:

```c
// ffi_ejemplo.c
long long sumar(long long a, long long b) { return a + b; }
double al_cuadrado(double x) { return x * x; }
```

Build:

```bash
cc -shared -fPIC -o libffi_ejemplo.so ffi_ejemplo.c
```

Use from BASILISCO:

```bsk
funcion main() -> entero {
  sea lib = cargar_ffi("./libffi_ejemplo.so")
  sea r_entero = llamar_ffi(lib, "sumar", [20, 22], "entero")
  sea r_real = llamar_ffi(lib, "al_cuadrado", [64.0], "real")
  descargar_ffi(lib)
  retornar 0
}
```

> The argument list is a BASILISCO `[...]` literal (array/list): `[64.0]` is a valid one-element `real` list. This construction is verified in the prototype tests (`prototipo/tests/ffi.rs`, `reales`/`area_circulo` cases).

## Text example (libc)

```bsk
sea c = cargar_ffi("c")
sea len = llamar_ffi(c, "strlen", ["Hola BASILISCO"], "entero")
mostrar len
descargar_ffi(c)
```

## Custom library example

C code (docs example):

```c
// mi_lib.c
#include <stdint.h>

int64_t sumar(int64_t a, int64_t b) {
    return a + b;
}
```

Build (example):

```bash
# Linux/macOS
gcc -shared -o mi_lib.so mi_lib.c
```

Use from BASILISCO:

```bsk
sea lib = cargar_ffi("./mi_lib")
mostrar llamar_ffi(lib, "sumar", [10, 20], "entero")   # 30
descargar_ffi(lib)
```

## Error handling

FFI errors are coded as E1070–E1082 (documented in the language guide):

| Code | Constant | Description |
|------|----------|-------------|
| E1070 | `FFI_LIB_NOT_FOUND` | Library not found |
| E1071 | `FFI_SYM_NOT_FOUND` | Symbol not found |
| E1072 | `FFI_INVALID_SIG` | Invalid signature |
| E1073 | `FFI_TYPE_MISMATCH` | Argument type mismatch |
| E1074 | `FFI_CALL_FAILED` | Call failed |
| E1075 | `FFI_INVALID_HANDLE` | Invalid or already unloaded handle |
| E1076 | `FFI_UNSUPPORTED_TYPE` | Unsupported type |
| E1077 | `FFI_BUFFER_TOO_SMALL` | Buffer too small |
| E1078 | `FFI_NULL_POINTER` | Unexpected null pointer |
| E1079 | `FFI_ABI_MISMATCH` | ABI mismatch |
| E1080 | `FFI_LIB_LOAD_FAILED` | Failed to load library |
| E1081 | `FFI_THREAD_UNSAFE` | Non-thread-safe operation |
| E1082 | `FFI_NOT_AVAILABLE` | FFI not available in this engine |

Handling pattern:

```bsk
intentar {
  sea handle = cargar_ffi("no_existe")
} rescatar e {
  si e.tipo == "FFI" {
    mostrar "FFI error: " + e.mensaje
  }
}
```

> **Note:** the `e` object and its fields (`tipo`, `mensaje`) follow the language's error model; use this pattern as documented in the FFI guide.

## Strict limitations

- **Scalars and text only** (plus opaque pointer/void as documented).
- **No callbacks.**
- **No C structs.**
- **No variadics (`...`).**
- **No user-managed opaque pointers as high-level objects** (pass/receive only).
- **No managed raw buffers.**
- **No sandbox:** FFI has process access.
- **Per-context registry (next):** each execution context (task) has its own library-id space, propagated to child tasks; outside a managed context the global registry is the fallback. In 0.8.1 the registry was process-global.
- **Native/WASM backends reject FFI** (BAS-7124).

## Engine/backend compatibility

| Feature | VM | Tree-Walk | Native | WASM |
|---------|-----|-----------|--------|------|
| `cargar_ffi` | ✅ | ✅ | ❌ (BAS-7124) | ❌ (BAS-7124) |
| `llamar_ffi` (scalars) | ✅ | ✅ | ❌ | ❌ |
| `llamar_ffi` (text) | ✅ | ✅ | ❌ | ❌ |
| `descargar_ffi` | ✅ | ✅ | ❌ | ❌ |

## Common mistakes

- **Library not found (E1070/E1080):** wrong name/path or library not installed.
- **Symbol not found (E1071):** misspelled or not exported function name.
- **Wrong signature/types (E1072/E1073/E1076):** argument list or return type doesn't match the C function.
- **Invalid handle (E1075):** using a handle after `descargar_ffi`.
- **Using FFI on native/WASM (BAS-7124/E1082 depending on context):** these backends reject it by design in 0.8.1.
- **Forgetting to unload:** resource leak; use `descargar_ffi` when done.

## Practical notes

- Wrap FFI in small BASILISCO functions to validate arguments before calling C.
- Verify with `basilisco analizar` before running/distributing.
- Test first on VM (default engine).
- Treat any FFI code as a memory/safety risk surface: review and test thoroughly.
- See also: [FFI in the language guide](/docs/language-guide/ffi) and [FFI limitations](/docs/ffi/limitations).
