---
sidebar_position: 1
title: 'Index'
description: 'BASILISCO syntax reference'
---

# Syntax reference

Quick reference for BASILISCO syntax. For detailed explanations, see the [Language guide](/docs/language-guide/).

## Keywords

### Control flow
```
si          sino        sino_si     mientras    para
cada        en          coincidir   caso        defecto
intentar    rescatar    finalmente  romper      continuar
retornar    error
```

### Declarations
```
funcion     sea         var         const       publico
tipo        trait       implementa  donde       externo
modulo      paquete     importar    exportar    usar
como        asincrono   esperar     canal       tarea
```

### Primitive types
```
entero      real        texto       booleano    nulo
verdadero   falso       arreglo     lista       mapa
```

### FFI and concurrency
```
cargar_ffi  llamar_ffi  descargar_ffi
iniciar_tarea  esperar_tarea  crear_canal  enviar  recibir  cerrar_canal
```

## Operators

### Precedence (highest to lowest)

| Precedence | Operators | Associativity |
|------------|-----------|---------------|
| 1 | `.` `[]` `()` | Left |
| 2 | `-` (unary) `no` | Right |
| 3 | `**` | Right |
| 4 | `*` `/` `%` | Left |
| 5 | `+` `-` | Left |
| 6 | `..` `..=` | Left |
| 7 | `<` `<=` `>` `>=` | Left |
| 8 | `==` `!=` | Left |
| 9 | `y` | Left |
| 10 | `o` | Left |
| 11 | `=` `+=` `-=` `*=` `/=` `%=` | Right |

## Literals

```bsk
# Integers
42          -17         1_000_000   0xFF        0b1010      0o755

# Reals
3.14        -2.5        1.5e10      1_000.50

# Text
"hola"      "línea 1\nlínea 2"      "🐍"        "con \"comillas\""

# Booleans
verdadero   falso

# Null
nulo

# Collections
[1, 2, 3]           # list/array
["a", "b", "c"]     # lista<texto>
```

## Declarations

### Variables
```bsk
sea nombre = valor              # Mutable, inferred
var nombre: tipo = valor        # Mutable, explicit
const NOMBRE = valor            # Immutable, compile-time
```

### Functions
```bsk
funcion nombre(param: tipo, ...) -> tipo_retorno {
  cuerpo
  retornar valor
}

# Implicit return (last expression)
funcion suma(a: entero, b: entero) -> entero {
  a + b
}
```

### Types
```bsk
tipo Nombre = tipo_existente           # Alias
tipo Nombre = { campo: tipo, ... }     # Struct
tipo Nombre = | Variante1 { ... } | Variante2 { ... }  # Enum/ADT
tipo Nombre<T> = ...                   # Generic
```

### Traits
```bsk
trait Nombre {
  funcion metodo(self: &Self) -> tipo;
}

impl Nombre for Tipo {
  funcion metodo(self: &Tipo) -> tipo { ... }
}
```

## Control flow

### Conditional
```bsk
si condicion {
  # ...
} sino si otra_condicion {
  # ...
} sino {
  # ...
}

# As an expression
sea x = si cond { 1 } sino { 2 }
```

### Loops
```bsk
mientras condicion {
  # ...
}

para cada elemento en coleccion {
  # ...
}

para cada indice, elemento en coleccion {
  # ...
}
```

### Pattern matching
```bsk
coincidir valor {
  caso Patron1 => expresion
  caso Patron2 { campo } => expresion
  caso _ => expresion_por_defecto
}
```

### Error handling
```bsk
intentar {
  codigo_riesgoso()
} rescatar e {
  manejo_error(e)
} finalmente {
  limpieza()
}
```

## Modules

```bsk
usar "ruta/archivo.bsk" como alias
usar "ruta/archivo.bsk" { simbolo1, simbolo2 }
usar "ruta/archivo.bsk" *           # Experimental

publico funcion api_publica() { ... }
publico const CONSTANTE = valor
```

## FFI

```bsk
sea handle = cargar_ffi("nombre_biblioteca")
sea resultado = llamar_ffi(handle, "funcion", [args...], "tipo_retorno")
descargar_ffi(handle)
```

## Concurrency

```bsk
sea tarea = iniciar_tarea(funcion() { ... })
sea resultado = esperar_tarea(tarea)

sea canal = crear_canal(capacidad?)
enviar(canal, valor)
sea valor = recibir(canal)
cerrar_canal(canal)
```

## Comments

```bsk
# Line comment
# Multiple
# lines
```

## File extensions

| Extension | Status |
|-----------|--------|
| `.bsk` | **Canonical** |
| `.nexo` | Legacy (warning) |
| `.nx` | Not supported (exit code 2) |
