---
sidebar_position: 1
title: 'Basic Syntax'
description: 'Fundamentals of BASILISCO syntax'
---

# Basic syntax

## Reserved keywords

The following words are reserved and cannot be used as identifiers:

```
funcion    sea      retornar   mostrar    para    cada     en
si         sino     sino_si   mientras   intentar rescatar romper
continuar  usar     publico   var        arreglo  lista     entero
texto      real     nulo      verdadero  falso    coindicir caso
defecto    tipo     trait     implementa donde    externo  modulo
paquete    importar exportar asincrono   esperar   canal    tarea
enviar     recibir  cerrar    iniciar    esperar_tarea crear_canal
cargar_ffi llamar_ffi descargar_ffi
```

## Identifiers

- Must start with a letter (a-z, A-Z) or underscore `_`
- Can contain letters, digits, and underscores
- **Case-sensitive**
- Convention: `snake_case` for variables/functions, `PascalCase` for types

```bsk
# Valid
sea nombre = "BASILISCO"
sea _privado = 42
sea Contador = 0
funcion mi_funcion() { }
tipo MiTipo = entero

# Invalid
sea 123nombre = "no"      # Starts with a digit
sea mi-variable = 1       # Hyphen not allowed
sea funcion = "clave"     # Reserved keyword
```

## Comments

```bsk
# Line comment

# Multi-line
# comment
# block

# Comments do not nest
```

## Literals

### Integers

```bsk
sea decimal = 42
sea negativo = -17
sea grande = 1_000_000    # Visual separator (ignored)
sea hex = 0xFF            # Hexadecimal
sea bin = 0b1010          # Binary
sea oct = 0o755           # Octal
```

### Reals (Decimal, not IEEE-754)

```bsk
sea pi = 3.14159
sea negativo = -2.5
sea cientifico = 1.5e10   # Scientific notation
sea con_separador = 1_000.50
```

> **Note**: BASILISCO uses arbitrary-precision decimal arithmetic (scaled integer), not `f64`. It avoids binary floating-point errors.

### Text

```bsk
sea simple = "Hola"
sea con_escapes = "Línea 1\nLínea 2\tTab"
sea unicode = "🐍 BASILISCO 🇪🇸"
sea multilinea = "Línea 1\
Línea 2"    # Line continuation (no actual line break)
```

Escape sequences: `\n` `\t` `\r` `\\` `\"` `\u{XXXX}`

### Booleans

```bsk
sea si = verdadero
sea no = falso
```

### Null

```bsk
sea vacio = nulo
```

## Operators

### Arithmetic

| Operator | Description | Example |
|----------|-------------|---------|
| `+` | Addition | `a + b` |
| `-` | Subtraction | `a - b` |
| `*` | Multiplication | `a * b` |
| `/` | Division | `a / b` |
| `%` | Modulo | `a % b` |
| `**` | Power | `2 ** 3` # => 8 |

### Comparison

| Operator | Description |
|----------|-------------|
| `==` | Equality |
| `!=` | Inequality |
| `<` | Less than |
| `>` | Greater than |
| `<=` | Less than or equal |
| `>=` | Greater than or equal |

### Logical

| Operator | Description |
|----------|-------------|
| `y` | Logical AND (short-circuit) |
| `o` | Logical OR (short-circuit) |
| `no` | Logical NOT |

### Assignment

```bsk
sea x = 10
x = x + 5      # Reassignment (requires mutable sea)
x += 5         # Compound assignment
x -= 3
x *= 2
x /= 4
x %= 3
```

### Text concatenation

```bsk
sea saludo = "Hola" + " " + "mundo"
# => "Hola mundo"
```

## File structure

```bsk
# archivo.bsk
# 1. Imports (optional)
usar "otro_modulo.bsk" como om
usar "utils.bsk" { helper, constante }

# 2. Constants and global variables (optional)
sea VERSION = "1.0.0"
const PI = 3.14159

# 3. Type definitions (optional)
tipo Punto = { x: entero, y: entero }

# 4. Functions
funcion saludar(nombre: texto) -> texto {
  retornar "Hola, " + nombre
}

# 5. Top-level code (optional, runs on import)
mostrar "Módulo cargado"
```

## Blocks and scope

```bsk
funcion ejemplo() {
  sea x = 1       # Function scope
  si verdadero {
    sea y = 2     # Block scope
    # x accessible here
  }
  # y NOT accessible here
}
```

## Semicolons

Semicolons are **not required** at the end of lines. BASILISCO uses significant line breaks.

```bsk
sea a = 1
sea b = 2
mostrar a + b
```

## Compilation directives (experimental)

```bsk
#![perfil = "v0.4"]
#![motor = "vm"]
#![optimizar = true]
```
