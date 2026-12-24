---
sidebar_position: 2
title: 'ABI C'
description: 'Convención ABI C usada por la FFI de BASILISCO 0.8.1: escalares, texto como cadena C y reglas de frontera'
---

# ABI C

> **Estado:** Experimental (0.8.x)

La FFI de BASILISCO usa la **convención de llamada C** del sistema para invocar funciones nativas. Esto permite interoperar con bibliotecas compartidas que exportan símbolos C, siempre dentro del subconjunto de tipos soportado por 0.8.1.

## Conceptos clave

- **ABI C del sistema**: la llamada sigue la convención C de la plataforma donde se ejecuta.
- **Símbolos C**: `llamar_ffi` busca el nombre de función exportado por la biblioteca.
- **Texto como cadena C**: las cadenas se pasan como C strings terminadas en nulo.
- **Reales como `double`**: los valores reales cruzan la frontera como `double`.
- **Enteros de 64 bits**: los enteros usan representación de 64 bits en la frontera.

## Qué significa “ABI C” en este contexto

ABI (Application Binary Interface) define cómo se pasan argumentos y cómo se devuelve el resultado a bajo nivel. Al usar ABI C, BASILISCO puede llamar funciones compiladas como C (o exportadas con ABI C) sin un protocolo propio.

Esto implica:

- la biblioteca debe estar disponible en el sistema;
- el símbolo debe existir con el nombre esperado;
- la firma (tipos de argumentos/retorno) que declaras debe coincidir con la función real.

## Mapeo de tipos en la frontera

| BASILISCO | Frontera C | Nota |
|---|---|---|
| `entero` | entero de 64 bits | Usar para valores enteros |
| `real` | `double` | Usar para valores de punto flotante |
| `texto` | `char*` / cadena C terminada en `\0` | Texto terminado en nulo |

## Ejemplo: `pow` (reales)

```bsk
sea m = cargar_ffi("m")
mostrar llamar_ffi(m, "pow", [2.0, 10.0], "real")   # 1024.0
descargar_ffi(m)
```

Aquí ambos argumentos son reales y el retorno también se declara como `real`.

## Ejemplo: `sqrt` (real)

```bsk
sea m = cargar_ffi("m")
mostrar llamar_ffi(m, "sqrt", [64.0], "real")   # 8.0
descargar_ffi(m)
```

## Ejemplo: texto como cadena C

```bsk
sea c = cargar_ffi("c")
sea s = "hola"
mostrar llamar_ffi(c, "strlen", [s], "entero")
descargar_ffi(c)
```

La cadena BASILISCO se pasa como cadena C terminada en nulo, que es lo que espera una función como `strlen`.

## Responsabilidad del llamador

La FFI no puede adivinar la firma real de la función C. Tú debes declarar correctamente:

- cuántos argumentos pasas;
- qué tipo tiene cada argumento;
- qué tipo de retorno esperas.

Una declaración incorrecta puede producir un error explícito (E1070–E1082 según el caso) o, en general en FFI nativa, comportamiento inseguro. Por eso el subconjunto de 0.8.1 es pequeño y estricto.

## Restricciones de ABI en 0.8.1

No están soportados en la frontera:

- structs por valor o por referencia compleja;
- callbacks (punteros a función pasados desde BASILISCO);
- argumentos variádicos;
- punteros opacos gestionados manualmente;
- buffers crudos.

Estas restricciones reducen ambigüedad y superficie de errores.

## Diagnóstico

Antes de ejecutar o distribuir, usa:

```bash
# terminal
basilisco analizar con_ffi.bsk
```

Y ante fallos en runtime, revisa los errores FFI (rango E1070–E1082) y confirma:

- biblioteca correcta;
- nombre de símbolo correcto;
- tipos/aritdad correctos.

## Limitaciones y estado

- **Experimental (0.8.x)**.
- **Solo ABI C**.
- **Solo escalares y texto**.
- **Sin sandbox**: el código nativo se ejecuta en el mismo proceso.

## Errores comunes

- **Confundir `real` con `entero`**: `pow`/`sqrt` esperan valores de punto flotante (`double`).
- **Asumir strings no terminadas en nulo**: en esta FFI el texto se maneja como cadena C terminada en nulo.
- **Llamar símbolos inexistentes**: error explícito de símbolo/biblioteca.
- **Usar funciones con firma no soportada**: variadics/callbacks/structs quedan fuera.

## Ver también

- [Tipos FFI](./types.md)
- [Limitaciones FFI](./limitations.md)
- [FFI](./index.md)
