---
sidebar_position: 2
title: 'Sintaxis básica'
description: 'Fundamentos de la sintaxis de BASILISCO: palabras clave, identificadores, literales, operadores, bloques y estructura de archivo.'
---

# Sintaxis básica

> **Estado:** Núcleo estable (Perfil v0.4). Esta página también lista palabras reservadas de features experimentales (0.8.x) para referencia completa; eso no significa que la sintaxis básica sea experimental.

Esta página describe los elementos fundamentales de la sintaxis de BASILISCO 0.8.1. El objetivo es que puedas leer y escribir programas válidos sin asumir comportamientos de otros lenguajes.

## Palabras clave reservadas

Las palabras clave tienen significado sintáctico. No pueden usarse como nombres de variables, funciones, parámetros ni tipos.

### Núcleo estable (Perfil v0.4)

| Palabra | Uso |
|---------|-----|
| `funcion` | Declara una función |
| `sea` | Declara una variable (con inferencia de tipo) |
| `var` | Declara una variable mutable con anotación explícita |
| `const` | Declara una constante en tiempo de compilación |
| `retornar` | Devuelve un valor desde una función |
| `mostrar` | Imprime una representación en salida estándar |
| `si` / `sino` / `sino_si` | Condicionales |
| `mientras` | Bucle condicional |
| `usar` | Importa un módulo |
| `publico` | Marca un símbolo como exportado |
| `verdadero` / `falso` | Literales booleanos |
| `nulo` | Literal nulo |
| `entero` / `texto` / `real` | Tipos primitivos |
| `y` / `o` / `no` | Operadores lógicos |

### Palabras reservadas experimentales o de evolución

Estas palabras existen en la gramática/reserva del lenguaje, pero su disponibilidad real depende de la característica y del motor en 0.8.1:

| Palabra | Uso previsto / actual | Estado 0.8.1 |
|---------|-----------------------|--------------|
| `para`, `cada`, `en` | Iteración `para cada ... en ...` | ⚠️ Experimental |
| `romper`, `continuar` | Control de bucles | ⚠️ Experimental |
| `intentar`, `rescatar` | Manejo estructurado de errores | ⚠️ Experimental |
| `coincidir`, `caso`, `defecto` | Pattern matching | ⚠️ Experimental |
| `tipo`, `trait`, `implementa`, `donde` | Tipos avanzados / traits | ⚠️ Experimental |
| `arreglo`, `lista` | Tipos de colección | ⚠️ Experimental |
| `externo`, `modulo`, `paquete`, `importar`, `exportar` | Evolución de módulos/FFI | Reservadas / cobertura variable |
| `asincrono`, `esperar`, `tarea`, `canal`, `enviar`, `recibir`, `cerrar`, `iniciar`, `esperar_tarea`, `crear_canal` | Concurrencia | ⚠️ Experimental (ver [Concurrencia](./concurrency.md)) |
| `cargar_ffi`, `llamar_ffi`, `descargar_ffi` | FFI C ABI | ⚠️ Experimental (ver [FFI](./ffi.md)) |

> **Nota:** La reserva de una palabra no implica que la característica esté completa o certificada en todos los motores.

## Identificadores

Los identificadores nombran variables, funciones, tipos, módulos y parámetros.

### Reglas

- Deben empezar con una letra (`a`-`z`, `A`-`Z`) o guion bajo `_`.
- Pueden contener letras, dígitos (`0`-`9`) y guiones bajos.
- Son **sensibles a mayúsculas/minúsculas** (`total` y `Total` son nombres distintos).
- No pueden coincidir con una palabra clave reservada.
- Se recomienda usar ASCII para máxima compatibilidad de herramientas.

### Convenciones recomendadas

| Elemento | Convención | Ejemplo |
|----------|------------|---------|
| Variables y funciones | `snake_case` | `suma_total`, `calcular_iva` |
| Constantes | `MAYUSCULAS_CON_GUION_BAJO` o `snake_case` claro | `MAX_INTENTOS`, `PI` |
| Tipos / structs / enums | `PascalCase` | `Punto`, `Resultado` |
| Módulos (archivo) | `snake_case.bsk` | `matematicas.bsk` |

### Ejemplos

```bsk
# Válidos
sea nombre = "BASILISCO"
sea _privado = 42
sea contador2 = 0
const MAX_INTENTOS = 3

funcion calcular_total() {
  retornar 0
}

# Inválidos (no usar)
# sea 123nombre = "no"      # empieza con dígito
# sea mi-variable = 1       # guion medio no permitido
# sea funcion = "clave"     # palabra reservada
```

## Comentarios

BASILISCO soporta comentarios de línea con `#`. Todo lo que sigue a `#` en la línea se ignora.

```bsk
# Comentario de línea

sea x = 10  # Comentario al final de una línea

# Comentario
# de varias
# líneas (una por línea)
```

Notas:

- No hay comentarios de bloque (`/* ... */`) como forma canónica documentada en esta guía.
- Los comentarios no se anidan.
- Usa comentarios para explicar *por qué*, no para repetir lo obvio.

## Literales

### Enteros (`entero`)

Los enteros son de **64 bits con signo** (`i64`). Un literal fuera de rango es error de desbordamiento.

```bsk
sea decimal = 42
sea negativo = -17
sea cero = 0
sea grande = 9000000000000000000
```

Sin bases alternativas (hex/oct/bin) ni separadores `_`: el lexer solo acepta dígitos decimales.

Notas y edge cases:

- El signo `-` en `-17` es un literal/expresión numérica negativa en contexto normal.
- La división entre enteros produce `real` o entero según la operación definida por el runtime; si necesitas un resultado entero específico, sé explícito en la lógica.
- El desbordamiento de 64 bits es error, no un valor envolvente ni precisión arbitraria.

### Reales (`real`)

`real` es **punto flotante binario IEEE-754** (`f64`): los literales con exponente son `real`. La aritmética decimal exacta es el tipo `decimal` (escala fija 9): `0.1 + 0.2` da `0.3`, mientras que `0.1e0 + 0.2e0` da `0.30000000000000004`.

```bsk
sea cientifico = 1.5e10      # real (f64)
sea cientifico_neg = 2.0e-3  # real (f64)
sea pi_aprox = 3.14159       # decimal exacto (escala 9)
sea precio = 19.99           # decimal exacto
```

Cuándo usar cada uno:

- `decimal`: valores exactos (precios, medidas, dinero).
- `real`: magnitudes con exponente o cálculos `f64`.

Cuándo preferir `entero`:

- Contadores, índices, cantidades discretas, IDs.

### Texto (`texto`)

Las cadenas son UTF-8 y se escriben entre comillas dobles.

```bsk
sea simple = "Hola"
sea con_espacios = "Hola BASILISCO"
sea unicode = "Ñandú 🐍"
sea vacio = ""
```

Secuencias de escape soportadas:

| Escape | Significado |
|--------|-------------|
| `\n` | Nueva línea |
| `\t` | Tabulación |
| `\\` | Barra invertida literal |
| `\"` | Comilla doble |

No hay escapes `\r` ni `\u{...}`: el lexer los rechaza como no soportados.

```bsk
sea multilinea_logica = "Linea 1\nLinea 2"
sea ruta = "C:\\temp\\archivo.txt"
sea comillas = "Dijo: \"hola\""
```

Errores comunes:

- Usar comillas simples para texto (no es la forma canónica de cadena).
- Olvidar escapar `"` o `\`.

### Booleanos (`booleano`)

```bsk
sea activo = verdadero
sea borrado = falso
```

Solo `verdadero` y `falso` son literales booleanos. No se debe asumir que enteros o `nulo` se comportan como booleanos implícitos.

### Nulo (`nulo`)

```bsk
sea vacio = nulo
```

`nulo` representa ausencia de valor. Úsalo cuando un valor "no existe" sea semánticamente distinto de cero, texto vacío o falso.

## Operadores

### Aritméticos

| Operador | Descripción | Ejemplo | Resultado |
|----------|-------------|---------|-----------|
| `+` | Suma | `2 + 3` | `5` |
| `-` | Resta | `5 - 2` | `3` |
| `*` | Multiplicación | `4 * 3` | `12` |
| `/` | División | `7 / 2` | según semántica numérica |
| `%` | Módulo/resto | `7 % 3` | `1` |
| `**` | Potencia | `2 ** 3` | `8` |

### Comparación

| Operador | Significado |
|----------|-------------|
| `==` | Igualdad |
| `!=` | Desigualdad |
| `<` | Menor que |
| `>` | Mayor que |
| `<=` | Menor o igual |
| `>=` | Mayor o igual |

Las comparaciones producen valores booleanos (`verdadero` / `falso`).

### Lógicos

| Operador | Significado | Nota |
|----------|-------------|------|
| `y` | AND lógico | Cortocircuito |
| `o` | OR lógico | Cortocircuito |
| `no` | NOT lógico | Unario |

```bsk
sea a = verdadero
sea b = falso

mostrar a y b     # => falso
mostrar a o b     # => verdadero
mostrar no a      # => falso
```

**Cortocircuito**: en `a y b`, si `a` es falso no se evalúa `b`; en `a o b`, si `a` es verdadero no se evalúa `b`. Esto importa si la derecha tiene efectos secundarios.

### Precedencia (de mayor a menor, práctica)

1. Llamadas/acceso (`f()`, `obj.campo`, `a[i]`)
2. Unarios (`-`, `no`)
3. Potencia (`**`)
4. Multiplicación/división/módulo (`*`, `/`, `%`)
5. Suma/resta (`+`, `-`)
6. Comparaciones (`==`, `!=`, `<`, `>`, `<=`, `>=`)
7. `y`
8. `o`
9. Asignación (`=`, `+=`, ...)

Cuando haya duda, usa paréntesis: hacen la intención explícita.

```bsk
sea resultado = (2 + 3) * 4
mostrar resultado  # => 20
```

### Asignación y asignación compuesta

```bsk
sea x = 10
x = x + 5
x += 5
x -= 3
x *= 2
x /= 4
x %= 3
```

Notas:

- La reasignación requiere una variable mutable (`sea` o `var`, según el caso).
- `const` no admite reasignación.

### Concatenación de texto

El operador `+` concatena texto cuando los operandos son cadenas:

```bsk
sea saludo = "Hola" + " " + "mundo"
mostrar saludo  # => Hola mundo
```

Si necesitas convertir un número a texto, usa una conversión explícita (ver [Variables y tipos](./variables-types.md)).

## Estructura de un archivo `.bsk`

Un archivo BASILISCO típico se organiza así:

```bsk
# archivo.bsk

# 1. Imports (opcional)
usar "utilidades.bsk" como util

# 2. Constantes y variables globales (opcional)
const VERSION = "1.0.0"
sea contador_global = 0

# 3. Definiciones de tipos (opcional, experimental)
# tipo Punto = { x: entero, y: entero }

# 4. Funciones
funcion saludar(nombre: texto) -> texto {
  retornar "Hola, " + nombre
}

# 5. Código de nivel superior (opcional)
mostrar saludar("BASILISCO")
```

Recomendación: mantén el código de nivel superior pequeño; para programas grandes, usa una función `main()` y llámala explícitamente.

## Bloques y alcance

Los bloques se delimitan con llaves `{ ... }`. Las variables declaradas dentro de un bloque tienen alcance de bloque.

```bsk
funcion ejemplo() {
  sea x = 1
  si verdadero {
    sea y = 2
    mostrar x  # accesible
    mostrar y  # accesible
  }
  # y no es accesible aquí
  mostrar x
}
```

Reglas prácticas:

- Prefiere el alcance más pequeño posible.
- Evita reutilizar nombres en bloques internos si genera confusión.

## Punto y coma

No se requiere punto y coma al final de las líneas. El salto de línea delimita instrucciones.

```bsk
sea a = 1
sea b = 2
mostrar a + b
```

## Directivas de compilación (experimental)

Algunos proyectos pueden usar directivas al inicio del archivo para declarar intención de perfil/motor. Trátalas como configuración experimental salvo que tu flujo de trabajo las requiera explícitamente.

```bsk
#![perfil = "v0.4"]
#![motor = "vm"]
```

## Errores comunes

- **Usar una palabra reservada como nombre**: `sea funcion = 1` falla.
- **Confundir asignación y comparación**: `=` asigna, `==` compara.
- **Esperar punto flotante binario**: `real` es decimal; no asumas comportamiento de `f64`.
- **Olvidar comillas en texto**: `"hola"` es texto, `hola` es identificador.
- **Mezclar tipos sin conversión**: convertir explícitamente cuando haga falta (`texto(42)`).
- **Reasignar una `const`**: las constantes no son mutables.

## Buenas prácticas

- Usa nombres descriptivos en español y consistentes.
- Mantén funciones cortas y con un propósito claro.
- Prefiere paréntesis ante dudas de precedencia.
- Declara constantes para valores que no deben cambiar.
- Escribe ejemplos pequeños y ejecútalos en la VM (motor por defecto) cuando verifiques comportamiento.