---
sidebar_position: 2
title: 'Variables and Types'
description: 'Declaration, inference, mutability, and primitive types'
---

# Variables and types

## Variable declaration

### `sea` — Mutable variable (type inference)

```bsk
sea nombre = "BASILISCO"      # Inferred type: texto
sea edad = 25                 # Inferred type: entero
sea precio = 19.99            # Inferred type: real
sea activo = verdadero        # Inferred type: booleano
sea vacio = nulo              # Inferred type: nulo
```

### `var` — Mutable variable with explicit annotation

```bsk
var nombre: texto = "BASILISCO"
var edad: entero = 25
var precio: real = 19.99
var activo: booleano = verdadero
var vacio: nulo = nulo
```

### `const` — Constant (compile-time)

```bsk
const PI = 3.14159265359
const MAX_INTENTOS = 3
const NOMBRE_APP = "MiApp"
```

> Constants must have a value known at compile time.

## Mutability

```bsk
sea contador = 0
contador = contador + 1     # ✅ Allowed (sea is mutable)

const LIMITE = 100
LIMITE = 200                # ❌ Error: immutable constant
```

## Type inference

The compiler infers the type from the initial value:

```bsk
sea a = 42          # entero
sea b = 3.14        # real
sea c = "hola"      # texto
sea d = verdadero   # booleano
sea e = nulo        # nulo
sea f = [1, 2, 3]   # lista<entero>
sea g = { x: 1 }    # { x: entero } (anonymous struct)
```

## Primitive types

| Type | Keyword | Description | Example |
|------|---------|-------------|---------|
| Integer | `entero` | Signed 64-bit (`i64`) | `42`, `-17` |
| Decimal | `decimal` | Fixed scale-9 decimal, exact | `3.14`, `-0.5` |
| Real | `real` | Binary64 floating point (`f64`) | `1.5e10`, `2.0e-3` |
| Text | `texto` | UTF-8 string | `"hola"`, `"🐍"` |
| Boolean | `booleano` | `verdadero` / `falso` | `verdadero` |
| Null | `nulo` | Absence of value | `nulo` |

## Type annotations in functions

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}

funcion saludar(nombre: texto) -> texto {
  retornar "Hola, " + nombre
}

funcion procesar(datos: lista<entero>) -> entero {
  sea suma = 0
  para cada n en datos {
    suma = suma + n
  }
  retornar suma
}
```

## Explicit conversions

```bsk
sea entero_valor = 42
sea texto_valor = texto(entero_valor)    # "42"

sea decimal_valor = a_decimal("3.14")    # decimal
sea real_valor = a_real("3.14")          # real (f64)

sea texto_num = "123"
sea parseado = a_entero(texto_num)       # 123 (fails if not valid)
```

> `real(x)` and `entero(x)` are not functions (they are type names): converting uses `a_entero`/`a_decimal`/`a_real`/`texto`.

## Compile-time type checking

```bsk
# These produce a compile-time error:
sea x: entero = "hola"        # Incompatible type
sea y: texto = 123            # Incompatible type
retornar "texto"              # In a function that returns integer
```

## Composite types (preview)

```bsk
# Fixed-size array (experimental)
var numeros: arreglo<entero, 5> = [1, 2, 3, 4, 5]

# Dynamic list (experimental)
sea dinamica: lista<entero> = [1, 2, 3]
dinamica.agregar(4)

# Struct (experimental)
tipo Punto = { x: entero, y: entero }
var origen: Punto = { x: 0, y: 0 }
```

> **Note**: `arreglo<T, N>`, `lista<T>`, structs, enums, generics, and traits are **experimental** in 0.8.x. See [Advanced types](/docs/types/).
