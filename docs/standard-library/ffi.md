---
sidebar_position: 7
title: 'FFI (stdlib)'
description: 'Puente FFI C en BASILISCO 0.8.1: cargar_ffi, llamar_ffi, descargar_ffi, tipos soportados, errores E1070-E1082 y limitaciones'
---

# FFI (stdlib)

> **Estado:** Experimental (0.8.x, fase 11 aprobada). Fuera de garantía.

La FFI (Foreign Function Interface) de BASILISCO permite cargar bibliotecas C compartidas y llamar funciones desde código BASILISCO. En 0.8.1 la superficie es deliberadamente pequeña: escalares y texto, sin callbacks ni estructuras C.

## API disponible

| Función | Firma documentada | Propósito |
|---------|-------------------|-----------|
| `cargar_ffi` | `cargar_ffi(nombre_o_ruta)` | Carga una biblioteca compartida y devuelve un handle. |
| `llamar_ffi` | `llamar_ffi(handle, "nombre_funcion", [args...], "tipo_retorno")` | Llama una función C. |
| `descargar_ffi` | `descargar_ffi(handle)` | Descarga/libera la biblioteca. |

## Tipos soportados (mapeo documentado)

| BASILISCO | C (ABI) | Notas |
|-----------|---------|-------|
| `entero` | `int64_t` | Entero con signo de 64 bits. |
| `real` | `double` | IEEE-754 double en la frontera FFI. |
| `texto` | `const char*` | UTF-8, terminado en null. |
| `puntero` | `void*` | Opaco, solo pasar/recibir. |
| `vacio` | `void` | Solo como tipo de retorno. |

## Ejemplo mínimo (Linux)

Biblioteca C de ejemplo:

```c
// ffi_ejemplo.c
long long sumar(long long a, long long b) { return a + b; }
double al_cuadrado(double x) { return x * x; }
```

Compilación:

```bash
cc -shared -fPIC -o libffi_ejemplo.so ffi_ejemplo.c
```

Uso desde BASILISCO:

```bsk
funcion main() -> entero {
  sea lib = cargar_ffi("./libffi_ejemplo.so")
  sea r_entero = llamar_ffi(lib, "sumar", [20, 22], "entero")
  sea r_real = llamar_ffi(lib, "al_cuadrado", [64.0], "real")
  descargar_ffi(lib)
  retornar 0
}
```

> La lista de argumentos es un literal `[...]` de BASILISCO (arreglo/lista): `[64.0]` es una lista válida de un elemento `real`. Esta construcción está verificada en las pruebas del prototipo (`prototipo/tests/ffi.rs`, casos `reales`/`area_circulo`).

## Ejemplo con texto (libc)

```bsk
sea c = cargar_ffi("c")
sea len = llamar_ffi(c, "strlen", ["Hola BASILISCO"], "entero")
mostrar len
descargar_ffi(c)
```

## Ejemplo con biblioteca propia

Código C (ejemplo de la documentación):

```c
// mi_lib.c
#include <stdint.h>

int64_t sumar(int64_t a, int64_t b) {
    return a + b;
}
```

Compilación (ejemplo):

```bash
# Linux/macOS
gcc -shared -o mi_lib.so mi_lib.c
```

Uso desde BASILISCO:

```bsk
sea lib = cargar_ffi("./mi_lib")
mostrar llamar_ffi(lib, "sumar", [10, 20], "entero")   # 30
descargar_ffi(lib)
```

## Manejo de errores

Los errores FFI están codificados como E1070–E1082 (documentados en la guía de lenguaje):

| Código | Constante | Descripción |
|--------|-----------|-------------|
| E1070 | `FFI_LIB_NOT_FOUND` | Biblioteca no encontrada |
| E1071 | `FFI_SYM_NOT_FOUND` | Símbolo no encontrado |
| E1072 | `FFI_INVALID_SIG` | Firma inválida |
| E1073 | `FFI_TYPE_MISMATCH` | Tipo de argumento no coincide |
| E1074 | `FFI_CALL_FAILED` | Fallo en llamada |
| E1075 | `FFI_INVALID_HANDLE` | Handle inválido o ya descargado |
| E1076 | `FFI_UNSUPPORTED_TYPE` | Tipo no soportado |
| E1077 | `FFI_BUFFER_TOO_SMALL` | Buffer insuficiente |
| E1078 | `FFI_NULL_POINTER` | Puntero nulo inesperado |
| E1079 | `FFI_ABI_MISMATCH` | Incompatibilidad ABI |
| E1080 | `FFI_LIB_LOAD_FAILED` | Fallo cargando biblioteca |
| E1081 | `FFI_THREAD_UNSAFE` | Operación no thread-safe |
| E1082 | `FFI_NOT_AVAILABLE` | FFI no disponible en este motor |

Patrón de manejo:

```bsk
intentar {
  sea handle = cargar_ffi("no_existe")
} rescatar e {
  si e.tipo == "FFI" {
    mostrar "Error FFI: " + e.mensaje
  }
}
```

> **Nota:** el objeto `e` y sus campos (`tipo`, `mensaje`) siguen el modelo de errores del lenguaje; usa este patrón tal como está documentado en la guía de FFI.

## Limitaciones estrictas

- **Solo escalares y texto** (más puntero opaco/vacío según mapeo documentado).
- **Sin callbacks.**
- **Sin structs C.**
- **Sin variadics (`...`).**
- **Sin punteros opacos gestionados por el usuario como objetos de alto nivel** (solo pasar/recibir).
- **Sin buffers crudos gestionados.**
- **Sin sandbox:** la FFI tiene acceso al proceso.
- **Registro por contexto (next):** cada contexto de ejecución (tarea) tiene su propio espacio de ids de biblioteca, propagado a tareas hijas; fuera de un contexto gestionado se usa el registro global como fallback. En 0.8.1 el registro era global por proceso.
- **Backends nativo/WASM rechazan FFI** (BAS-7124).

## Compatibilidad por motor/backend

| Característica | VM | Tree-Walk | Nativo | WASM |
|----------------|-----|-----------|--------|------|
| `cargar_ffi` | ✅ | ✅ | ❌ (BAS-7124) | ❌ (BAS-7124) |
| `llamar_ffi` (escalares) | ✅ | ✅ | ❌ | ❌ |
| `llamar_ffi` (texto) | ✅ | ✅ | ❌ | ❌ |
| `descargar_ffi` | ✅ | ✅ | ❌ | ❌ |

## Errores comunes

- **Biblioteca no encontrada (E1070/E1080):** nombre/ruta incorrecta o biblioteca no instalada.
- **Símbolo no encontrado (E1071):** nombre de función mal escrito o no exportado.
- **Firma/tipos incorrectos (E1072/E1073/E1076):** la lista de argumentos o el tipo de retorno no coincide con la función C.
- **Handle inválido (E1075):** usar un handle después de `descargar_ffi`.
- **Usar FFI en nativo/WASM (BAS-7124/E1082 según contexto):** estos backends la rechazan por diseño en 0.8.1.
- **Olvidar descargar:** fuga de recursos; usa `descargar_ffi` al terminar.

## Notas prácticas

- Encapsula la FFI en funciones BASILISCO pequeñas para validar argumentos antes de llamar a C.
- Verifica con `basilisco analizar` antes de ejecutar/distribuir.
- Prueba primero en VM (motor por defecto).
- Trata cualquier código con FFI como superficie de riesgo de memoria/seguridad: revisa y prueba exhaustivamente.
- Consulta también: [FFI en la guía del lenguaje](/docs/language-guide/ffi) y [Limitaciones de FFI](/docs/ffi/limitations).
