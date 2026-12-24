---
sidebar_position: 3
title: 'Tipos FFI'
description: 'Mapeo de tipos entre BASILISCO y C en la FFI 0.8.1: entero, real y texto; qué tipos quedan fuera'
---

# Tipos FFI

> **Estado:** Experimental (0.8.x)

En BASILISCO 0.8.1, la FFI soporta un subconjunto pequeño de tipos para cruzar la frontera con C: **enteros**, **reales** y **texto**. Esta restricción es intencional: simplifica el contrato ABI y evita casos peligrosos o ambiguos.

## Mapeo soportado

| BASILISCO | C (frontera) | Uso típico |
|---|---|---|
| `entero` | entero C de 64 bits | contadores, tamaños, valores enteros |
| `real` | `double` | cálculos numéricos en punto flotante |
| `texto` | cadena C terminada en nulo (`\0`) | nombres, rutas, mensajes simples |

## Enteros

Usa `entero` cuando la función C espera/retorna un valor entero.

```bsk
sea c = cargar_ffi("c")
sea s = "hola"
mostrar llamar_ffi(c, "strlen", [s], "entero")
descargar_ffi(c)
```

En la frontera, el valor se maneja como entero de 64 bits.

## Reales

Usa `real` para funciones que trabajan con `double`.

```bsk
sea m = cargar_ffi("m")
mostrar llamar_ffi(m, "sqrt", [64.0], "real")
descargar_ffi(m)
```

Si la función C es de punto flotante, declara `real` tanto en argumentos como en retorno según corresponda.

## Texto

El tipo `texto` se pasa como **cadena C terminada en nulo**.

```bsk
sea c = cargar_ffi("c")
mostrar llamar_ffi(c, "strlen", ["Basilisco"], "entero")
descargar_ffi(c)
```

Esto es adecuado para APIs C que reciben `const char*` o equivalente.

## Tipos no soportados

Los siguientes tipos/casos quedan fuera en 0.8.1:

- **Structs** (por valor o por puntero con layout gestionado por el usuario)
- **Callbacks** (funciones BASILISCO pasadas como puntero a función C)
- **Variadics** (funciones C de argumentos variables)
- **Punteros opacos** (handles nativos arbitrarios gestionados manualmente)
- **Buffers crudos** (memoria binaria arbitraria, lectura/escritura directa)

Si una biblioteca requiere alguno de estos, no puede exponerse directamente mediante este subconjunto de FFI.

## Cómo elegir el tipo correcto

1. Consulta la firma C real de la función.
2. Elige el tipo BASILISCO equivalente del subconjunto soportado.
3. Declara el tipo de retorno correcto en `llamar_ffi`.
4. Prueba con un caso pequeño y conocido.

### Ejemplos de decisión

- `double sqrt(double x)` → argumento `real`, retorno `real`.
- `double pow(double x, double y)` → argumentos `real, real`, retorno `real`.
- `size_t strlen(const char* s)` → argumento `texto`, retorno `entero` (en el modelo de esta FFI).

## Errores de tipo

Un desajuste de tipos puede causar error FFI (rango E1070–E1082) o una llamada inválida. Síntomas típicos:

- resultado numérico absurdo;
- fallo al llamar el símbolo;
- error explícito de tipos/argumentos.

Usa `basilisco analizar` y prueba con valores conocidos.

## Limitaciones y estado

- **Solo escalares y texto** en 0.8.1.
- **Sin conversión automática compleja** más allá del mapeo soportado.
- **Sin gestión manual de memoria nativa** expuesta por este subconjunto.

## Errores comunes

- **Pasar entero donde se espera `double`**: usa `real` para APIs de punto flotante.
- **Esperar poder pasar structs**: no soportado.
- **Intentar pasar una función como callback**: no soportado.
- **Tratar texto como buffer mutable**: la frontera definida es cadena C terminada en nulo.
- **Asumir soporte de punteros**: no hay punteros opacos en este subconjunto.

## Ver también

- [ABI C](./c-abi.md)
- [Limitaciones FFI](./limitations.md)
- [FFI](./index.md)
