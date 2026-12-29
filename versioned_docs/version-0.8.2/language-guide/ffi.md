---
sidebar_position: 10
title: 'FFI (Interoperabilidad C)'
description: 'FFI de BASILISCO 0.8.2: puente ABI C para llamar funciones nativas con escalares y texto, con limitaciones de seguridad.'
---

# FFI — Interoperabilidad con C

> **Referencia canónica:** ver [FFI (referencia)](../ffi/index.md) y [FFI stdlib](../standard-library/ffi.md) para firmas, tipos y códigos de error.


La FFI (Foreign Function Interface) permite llamar funciones de bibliotecas nativas desde BASILISCO mediante un **puente ABI C**.

> ⚠️ **Experimental en 0.8.x.** La FFI actual es mínima: solo escalares y texto en el subconjunto soportado. No hay sandbox. Los backends nativo y WASM rechazan FFI.

## ¿Qué permite (y qué no)?

### Soportado (subconjunto 0.8.2)

- Cargar una biblioteca compartida (`.so`, `.dll`, `.dylib`).
- Llamar funciones C con firma compatible.
- Tipos básicos: enteros, reales, texto y puntero opaco/void en el contexto soportado.
- Descargar la biblioteca.

### No soportado

- Callbacks de C hacia BASILISCO.
- Structs C por valor o layout complejo.
- Funciones variádicas (`...`).
- Punteros opacos arbitrarios gestionados por el usuario.
- Buffers crudos/memoria manual.
- Sandbox o aislamiento de seguridad.
- FFI en backends nativo/WASM.

## Modelo de seguridad

La FFI ejecuta código nativo dentro del mismo proceso. Eso implica:

- un bug en la biblioteca C puede romper el proceso;
- no hay sandbox de BASILISCO que limite al código nativo;
- la validación de tipos/firmas es responsabilidad compartida (runtime + tu código).

Usa FFI solo con bibliotecas confiables.

## API básica

### `cargar_ffi(ruta_o_nombre)`

Carga una biblioteca y devuelve un handle.

```bsk
sea m = cargar_ffi("m")
```

Notas:

- El nombre depende del sistema (`m`, `c`, o ruta a un `.so`/`.dll`/`.dylib`).
- Si la biblioteca no puede cargarse, se produce un error.

### `llamar_ffi(handle, simbolo, args, tipo_retorno)`

Llama a una función exportada por la biblioteca.

```bsk
sea m = cargar_ffi("m")
sea raiz = llamar_ffi(m, "sqrt", [64.0], "real")
mostrar raiz  # => 8.0
```

Parámetros:

- `handle`: valor devuelto por `cargar_ffi`.
- `simbolo`: nombre de la función C (texto).
- `args`: lista de argumentos.
- `tipo_retorno`: nombre del tipo esperado (`"entero"`, `"real"`, `"texto"`, `"puntero"`, `"vacio"`).

### `descargar_ffi(handle)`

Libera/descarga la biblioteca asociada al handle.

```bsk
descargar_ffi(m)
```

## Mapeo de tipos

| BASILISCO | C (ABI) | Notas |
|-----------|---------|-------|
| `entero` | `int64_t` | Entero con signo de 64 bits en la frontera FFI |
| `real` | `double` | IEEE-754 double en la frontera C |
| `texto` | `const char*` | UTF-8, terminado en `\0` (según convenio C) |
| `puntero` | `void*` | Opaco; uso limitado |
| `vacio` | `void` | Solo como retorno |

> Nota: aunque `real` en BASILISCO es decimal, al pasar por FFI C se convierte a/desde `double` en la frontera ABI. Ten esto en cuenta para precisión.

## Ejemplo: matemáticas con libm

```bsk
sea m = cargar_ffi("m")

funcion seno(x: real) -> real {
  retornar llamar_ffi(m, "sin", [x], "real")
}

funcion potencia(base: real, exp: real) -> real {
  retornar llamar_ffi(m, "pow", [base, exp], "real")
}

mostrar seno(0.0)          # => 0.0
mostrar potencia(2.0, 8.0) # => 256.0

descargar_ffi(m)
```

## Ejemplo: función propia en C

### Código C

```c
// mi_lib.c
#include <stdint.h>

int64_t sumar(int64_t a, int64_t b) {
    return a + b;
}

double dividir(double a, double b) {
    if (b == 0.0) return 0.0;
    return a / b;
}
```

### Compilación

```bash
# Linux
gcc -shared -fPIC -o libmi_lib.so mi_lib.c

# macOS
gcc -shared -fPIC -o libmi_lib.dylib mi_lib.c

# Windows (MinGW)
gcc -shared -o mi_lib.dll mi_lib.c
```

### Uso desde BASILISCO

```bsk
sea lib = cargar_ffi("./libmi_lib.so")

mostrar llamar_ffi(lib, "sumar", [10, 20], "entero")   # => 30
mostrar llamar_ffi(lib, "dividir", [7.0, 2.0], "real") # => 3.5

descargar_ffi(lib)
```

Ajusta la ruta/nombre de la biblioteca según tu sistema operativo.

## Manejo de errores FFI

La FFI puede fallar por carga, símbolo, firma o tipo.

Códigos orientativos (E1070-E1082):

| Código | Nombre | Causa típica |
|--------|--------|--------------|
| E1070 | `FFI_LIB_NOT_FOUND` | No existe la biblioteca |
| E1071 | `FFI_SYM_NOT_FOUND` | La función no existe |
| E1072 | `FFI_INVALID_SIG` | Firma incompatible |
| E1073 | `FFI_TYPE_MISMATCH` | Tipo de argumento/retorno incorrecto |
| E1074 | `FFI_CALL_FAILED` | Fallo al ejecutar la llamada |
| E1075 | `FFI_INVALID_HANDLE` | Handle inválido o ya descargado |
| E1076 | `FFI_UNSUPPORTED_TYPE` | Tipo no soportado por el puente |
| E1077 | `FFI_BUFFER_TOO_SMALL` | Buffer insuficiente |
| E1078 | `FFI_NULL_POINTER` | Puntero nulo inesperado |
| E1079 | `FFI_ABI_MISMATCH` | ABI incompatible |
| E1080 | `FFI_LIB_LOAD_FAILED` | Error interno al cargar |
| E1081 | `FFI_THREAD_UNSAFE` | Uso no seguro en contexto concurrente |
| E1082 | `FFI_NOT_AVAILABLE` | FFI no disponible en el motor/backend |

Ejemplo:

```bsk
intentar {
  sea h = cargar_ffi("no_existe")
} rescatar e {
  mostrar "Error FFI"
  mostrar e
}
```

> La estructura exacta del error es experimental; el manejo fino por código/campo depende del motor.

## Buen patrón: wrapper seguro

Encapsula la FFI en un módulo BASILISCO para no repetir firmas y validaciones.

```bsk
# math_nativa.bsk
sea _m = cargar_ffi("m")

publico funcion raiz(x: real) -> real {
  si x < 0.0 {
    error "raiz: x no puede ser negativo"
  }
  retornar llamar_ffi(_m, "sqrt", [x], "real")
}

publico funcion cerrar_math() {
  descargar_ffi(_m)
}
```

```bsk
usar "math_nativa.bsk" como mn

mostrar mn.raiz(81.0)
mn.cerrar_math()
```

## Errores comunes

- **Firma C incorrecta**: tipos o cantidad de argumentos no coinciden.
- **Tipo de retorno mal declarado**: provoca interpretación incorrecta.
- **Usar texto para APIs que esperan buffers mutables**: no soportado.
- **Olvidar descargar**: fuga de recursos del handle.
- **Asumir FFI en nativo/WASM**: está rechazado (BAS-7124 / no disponible).
- **Pasar punteros arbitrarios**: fuera del subconjunto seguro soportado.

## Buenas prácticas

- Mantén la superficie FFI pequeña.
- Declara wrappers tipados en BASILISCO.
- Valida argumentos antes de llamar a C.
- Centraliza carga/descarga de handles.
- Prueba en VM (camino principal).
- Documenta plataforma y versión de la biblioteca nativa.
- Trata toda llamada FFI como código no seguro.

## Estado por motor

| Característica | VM | Tree-Walk | Nativo | WASM |
|----------------|----|-----------|--------|------|
| `cargar_ffi` | ✅ Experimental | ✅ Experimental | ❌ Rechazado | ❌ Rechazado |
| `llamar_ffi` escalares | ✅ Experimental | ✅ Experimental | ❌ | ❌ |
| `llamar_ffi` texto | ✅ Experimental | ✅ Experimental | ❌ | ❌ |
| `descargar_ffi` | ✅ Experimental | ✅ Experimental | ❌ | ❌ |
| Callbacks / structs / variádicos | ❌ | ❌ | ❌ | ❌ |