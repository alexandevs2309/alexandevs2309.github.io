---
sidebar_position: 3
title: 'Variables y tipos'
description: 'Declaración de variables, mutabilidad, inferencia, tipos primitivos, conversiones y reglas de tipado en BASILISCO 0.8.1.'
---

# Variables y tipos

Esta página explica cómo declara BASILISCO las variables, cómo funciona la mutabilidad y qué tipos primitivos ofrece en 0.8.1.

## Declaración de variables

BASILISCO tiene tres formas principales de declarar nombres: `sea`, `var` y `const`.

### `sea` — variable con inferencia de tipo

`sea` declara una variable y deduce su tipo a partir del valor inicial.

```bsk
sea nombre = "BASILISCO"      # texto
sea edad = 25                 # entero
sea precio = 19.99            # real
sea activo = verdadero        # booleano
sea vacio = nulo              # nulo
```

Úsala cuando el tipo se entiende claramente por el valor inicial.

### `var` — variable mutable con anotación explícita

`var` permite declarar el tipo de forma explícita. Es útil en APIs internas, cuando quieres documentar la intención o cuando el tipo inicial no es obvio.

```bsk
var nombre: texto = "BASILISCO"
var edad: entero = 25
var precio: real = 19.99
var activo: booleano = verdadero
```

### `const` — constante

`const` declara un nombre cuyo valor no debe cambiar.

```bsk
const PI = 3.14159265359
const MAX_INTENTOS = 3
const NOMBRE_APP = "MiApp"
```

Recomendaciones:

- Usa `const` para valores de configuración fija, límites y constantes matemáticas.
- Elige nombres en mayúsculas o un nombre claramente constante.

> **Nota:** Las constantes están pensadas para valores conocidos en tiempo de compilación. Evita depender de efectos de ejecución para inicializarlas.

## Mutabilidad y reasignación

Una variable mutable puede cambiar de valor después de declararse.

```bsk
sea contador = 0
contador = contador + 1
mostrar contador  # => 1

var total: entero = 10
total = 20
mostrar total     # => 20
```

Una constante no puede reasignarse:

```bsk
const LIMITE = 100
# LIMITE = 200   # Error: no se puede reasignar una constante
```

### Buenas prácticas de mutabilidad

- Prefiere `const` cuando el valor no cambia.
- Usa `sea` para estado local que sí necesita cambiar.
- Usa `var` con tipo explícito cuando el tipo sea parte importante del contrato local.
- Reduce la mutación compartida: facilita razonar y probar.

## Inferencia de tipos

El compilador infiere el tipo a partir de la expresión inicial.

```bsk
sea a = 42          # entero
sea b = 3.14        # real
sea c = "hola"      # texto
sea d = verdadero   # booleano
sea e = nulo        # nulo
```

La inferencia no elimina el tipado: el valor sigue teniendo un tipo. Si intentas usarlo de forma incompatible, el compilador/runtime lo reportará según el caso.

### Cuándo anotar tipos explícitamente

- Firmas de funciones públicas (recomendado siempre).
- Variables cuyo tipo no es evidente al leer.
- Colecciones vacías (para indicar el tipo de elemento).
- Puntos de integración donde el contrato importa (FFI, módulos, APIs).

## Tipos primitivos

| Tipo | Palabra clave | Descripción | Ejemplos |
|------|---------------|-------------|----------|
| Entero | `entero` | Entero con signo de 64 bits (`i64`) | `0`, `42`, `-17` |
| Decimal | `decimal` | Decimal de escala fija 9, exacto | `3.14`, `-0.5` |
| Real | `real` | Punto flotante binario de 64 bits (`f64`) | `1.5e10`, `2.0e-3` |
| Texto | `texto` | Cadena UTF-8 | `"hola"`, `"🐍"` |
| Booleano | `booleano` | Valor lógico | `verdadero`, `falso` |
| Nulo | `nulo` | Ausencia de valor | `nulo` |

### `entero`

- 64 bits con signo: un literal fuera de rango es error de desbordamiento.
- Adecuado para contadores, tamaños, índices y cálculos exactos enteros.

```bsk
sea pequeno = 10
sea grande = 9000000000000000000
sea negativo = -500
```

### `decimal` y `real`

- `decimal` es exacto (escala fija 9): `19.99` es `decimal`, y `0.1 + 0.2` da `0.3`.
- `real` es punto flotante binario IEEE-754 (`f64`): los literales con exponente (`1.5e10`) son `real`, y `0.1e0 + 0.2e0` da `0.30000000000000004`.
- Son tipos distintos sin conversión implícita: `var r: real = 3.14` falla (E1004). Usa `3.14e0` o `a_real("3.14")` para un `real`, y `a_decimal("3.14")` para un `decimal`.

```bsk
sea precio = 19.99
mostrar precio * 3   # 59.97 (decimal exacto)
sea cientifico = 1.5e10
mostrar cientifico   # real (f64)
```

Nota importante:

- No asumas artefactos de `f64` en el tipo `decimal`, ni exactitud decimal en `real`.
- Valida precisión/escala según tu dominio (dinero, mediciones, etc.).

### `texto`

- Cadena UTF-8.
- Se escribe entre comillas dobles.
- Soporta escapes como `\n`, `\t`, `\"` y `\\` (no `\u{...}` ni `\r`).

```bsk
sea nombre = "Ana"
sea mensaje = "Hola, " + nombre
mostrar mensaje  # => Hola, Ana
```

### `booleano`

- Solo `verdadero` y `falso`.
- Resultado típico de comparaciones y operadores lógicos.

```bsk
sea mayor = 10 > 3
mostrar mayor  # => verdadero
```

### `nulo`

- Representa "sin valor".
- Útil como estado inicial o marcador explícito.

```bsk
sea resultado = nulo
# ... más tarde asignar un valor real
resultado = 42
```

## Anotaciones de tipo en funciones

Las anotaciones en funciones documentan el contrato y ayudan a detectar errores.

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}

funcion saludar(nombre: texto) -> texto {
  retornar "Hola, " + nombre
}

funcion es_mayor(edad: entero) -> booleano {
  retornar edad >= 18
}
```

Reglas prácticas:

- Anota siempre parámetros y tipo de retorno en funciones públicas.
- Si una función no devuelve un valor útil, mantén su comportamiento coherente y explícito (evita retornos ambiguos).

## Conversiones explícitas

Las conversiones deben ser explícitas cuando cambias de representación.

```bsk
sea entero_valor = 42
sea real_valor = real(entero_valor)      # 42.0
sea texto_valor = texto(entero_valor)    # "42"

sea valor_real = 3.14
sea entero_truncado = entero(valor_real) # 3 (trunca, no redondea)

sea texto_num = "123"
sea parseado = entero(texto_num)         # 123
```

### Notas sobre conversiones

- `entero(real)` trunca la parte decimal (no redondea).
- La conversión de `texto` a número puede fallar si el contenido no es válido.
- Prefiere validar entrada externa antes de convertir.

```bsk
funcion mostrar_total(cantidad: entero) {
  mostrar "Total: " + texto(cantidad)
}
```

## Comprobación de tipos

BASILISCO es tipado. Los usos incompatibles deben detectarse.

Ejemplos de incompatibilidades típicas (no válidas):

```bsk
# sea x: entero = "hola"      # texto no es entero
# sea y: texto = 123          # entero no es texto
# const MAX = 10
# MAX = 20                    # constante no reasignable
```

Mensajes y momento exacto de detección pueden variar según el motor/contexto, pero la regla semántica es la misma: no mezclar tipos sin una conversión válida.

## Tipos compuestos (vista previa)

BASILISCO 0.8.1 incluye tipos compuestos en estado experimental.

```bsk
# Arreglo de tamaño fijo (experimental)
var numeros: arreglo<entero, 5> = [1, 2, 3, 4, 5]

# Lista dinámica (experimental)
sea dinamica: lista<entero> = [1, 2, 3]
```

También existen structs, enums/ADTs, genéricos y traits en forma experimental (ver [Avanzado](./advanced.md)).

> **Importante:** trata estas características como experimentales en 0.8.x. La cobertura varía entre VM, Tree-Walk, nativo y WASM.

## Alcance (scope)

- Una variable declarada en un bloque `{ ... }` vive dentro de ese bloque.
- Los parámetros de función viven en el cuerpo de la función.
- Evita depender de nombres externos cuando puedas pasar parámetros explícitamente.

```bsk
funcion demo() {
  sea externa = 10
  si verdadero {
    sea interna = 20
    mostrar externa
    mostrar interna
  }
  mostrar externa
  # mostrar interna  # fuera de alcance
}
```

## Errores comunes

- **Olvidar el tipo en colecciones vacías**: `sea xs = []` puede ser ambiguo; prefiere `sea xs: lista<entero> = []`.
- **Confundir `real` con binario**: `real` es decimal.
- **Esperar redondeo en `entero(real)`**: trunca.
- **Reasignar `const`**: no permitido.
- **Usar `nulo` como 0 o texto vacío**: semánticamente distinto.
- **Confiar en conversión implícita**: hazla explícita.

## Resumen de elección rápida

| Necesitas | Usa |
|-----------|-----|
| Valor fijo | `const` |
| Variable local mutable | `sea` |
| Variable local con tipo explícito | `var` |
| Número entero exacto | `entero` |
| Número decimal | `real` |
| Texto UTF-8 | `texto` |
| Estado lógico | `booleano` |
| Ausencia de valor | `nulo` |