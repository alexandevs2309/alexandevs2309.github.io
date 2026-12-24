---
sidebar_position: 1
title: 'FFI'
description: 'Interfaz de funciones foráneas (FFI) de BASILISCO 0.8.1: llamadas a bibliotecas C con ABI C, tipos escalares y texto'
---

# FFI

> **Estado:** Experimental (0.8.x, fase 11 aprobada)

La FFI (Foreign Function Interface) de BASILISCO permite llamar funciones de bibliotecas compartidas C desde código `.bsk`. El puente usa la **ABI C** del sistema y soporta un subconjunto acotado: **escalares y texto**.

La FFI es potente pero insegura por naturaleza: el código C se ejecuta en el **mismo proceso**, sin sandbox. En 0.8.1 debe usarse con criterio y solo con bibliotecas confiables.

## Conceptos clave

- **`cargar_ffi`**: carga una biblioteca compartida.
- **`llamar_ffi`**: invoca una función de la biblioteca cargada.
- **`descargar_ffi`**: descarga/libera el handle de la biblioteca.
- **ABI C**: convención de llamada C del sistema.
- **Tipos soportados**: enteros, reales (`double`) y texto (cadena C terminada en nulo).
- **Sin sandbox**: el código nativo corre en el mismo proceso que el runtime.

## Ejemplo básico

```bsk
sea m = cargar_ffi("m")
mostrar llamar_ffi(m, "sqrt", [64.0], "real")
descargar_ffi(m)
```

Este ejemplo carga la biblioteca matemática del sistema (`m`), llama a `sqrt` con un argumento real y pide el resultado como `real`.

## Flujo de uso

1. **Cargar** la biblioteca con `cargar_ffi`.
2. **Llamar** funciones con `llamar_ffi`, indicando argumentos y el tipo de resultado esperado.
3. **Descargar** la biblioteca con `descargar_ffi` cuando ya no se necesite.
4. **Analizar** el programa con `basilisco analizar` antes de distribuirlo.

## Modelo mental

### Handle de biblioteca

`cargar_ffi` devuelve un valor que representa la biblioteca cargada. Ese handle se pasa a `llamar_ffi` y a `descargar_ffi`.

### Llamada

`llamar_ffi` necesita:

- el handle de la biblioteca;
- el nombre de la función (símbolo C);
- la lista de argumentos;
- el tipo de resultado esperado.

Ejemplo:

```bsk
mostrar llamar_ffi(m, "pow", [2.0, 10.0], "real")   # 1024.0
```

## Tipos soportados (resumen)

| Tipo BASILISCO | Tipo C en la frontera |
|---|---|
| `entero` | entero C (64 bits en la frontera) |
| `real` | `double` |
| `texto` | cadena C terminada en nulo |

No hay soporte para structs, callbacks, variadics, punteros opacos ni buffers crudos. Ver [Tipos FFI](./types.md).

## Seguridad y riesgos

La FFI no tiene sandbox:

- una función C puede leer/escribir memoria del proceso;
- un bug nativo puede bloquear o corromper el proceso;
- una ABI/tipo mal declarado puede causar comportamiento indefinido a nivel nativo.

Recomendaciones:

- usa solo bibliotecas confiables;
- declara los tipos correctos;
- valida entradas antes de cruzar la frontera;
- prueba en entorno controlado.

## Compatibilidad de backends

- **FFI**: disponible en el subconjunto experimental soportado por el runtime correspondiente.
- **Nativo/WASM**: rechazan FFI. El diagnóstico asociado es **BAS-7124**.

## Errores

Los errores de FFI están codificados en el rango **E1070–E1082**. Casos típicos incluyen biblioteca o símbolo ausente. Los errores deben tratarse como explícitos: corrige la carga, el nombre del símbolo o los tipos.

```bash
# terminal
basilisco analizar con_ffi.bsk
```

## Limitaciones y estado

- **Experimental (fase 11 aprobada)**.
- **Solo ABI C**.
- **Solo escalares y texto**.
- **Sin callbacks, structs, variadics, punteros opacos, buffers crudos**.
- **Sin sandbox**.
- **Nativo/WASM rechazan FFI (BAS-7124)**.

## Errores comunes

- **Tipo de retorno incorrecto**: pedir `"entero"` cuando la función devuelve `double` (o viceversa) puede romper la llamada.
- **Nombre de símbolo incorrecto**: falla con error explícito; verifica el nombre exacto exportado por la biblioteca.
- **Olvidar `descargar_ffi`**: deja el handle cargado más tiempo del necesario.
- **Pasar texto esperando memoria mutable**: el texto cruza como cadena C; no asumas buffers mutables.
- **Intentar usar FFI en nativo/WASM**: será rechazado (BAS-7124).

## Ver también

- [ABI C](./c-abi.md)
- [Tipos FFI](./types.md)
- [Limitaciones FFI](./limitations.md)
