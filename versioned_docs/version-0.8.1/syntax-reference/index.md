---
sidebar_position: 1
title: 'Índice'
description: 'Referencia de sintaxis BASILISCO'
---

# Referencia de sintaxis

Referencia rápida de la sintaxis de BASILISCO. Para explicaciones detalladas, ver [Guía del lenguaje](/docs/language-guide/).

## Palabras clave

### Control de flujo
```
si          sino        sino_si     mientras    para
cada        en          coincidir   caso        defecto
intentar    rescatar    finalmente  romper      continuar
retornar    error
```

### Declaraciones
```
funcion     sea         var         const       publico
tipo        trait       implementa  donde       externo
modulo      paquete     importar    exportar    usar
como        asincrono   esperar     canal       tarea
```

### Tipos primitivos
```
entero      real        texto       booleano    nulo
verdadero   falso       arreglo     lista       mapa
```

### FFI y concurrencia
```
cargar_ffi  llamar_ffi  descargar_ffi
iniciar_tarea  esperar_tarea  crear_canal  enviar  recibir  cerrar_canal
```

## Operadores

### Precedencia (mayor a menor)

| Precedencia | Operadores | Asociatividad |
|-------------|------------|---------------|
| 1 | `.` `[]` `()` | Izquierda |
| 2 | `-` (unario) `no` | Derecha |
| 3 | `**` | Derecha |
| 4 | `*` `/` `%` | Izquierda |
| 5 | `+` `-` | Izquierda |
| 6 | `..` `..=` | Izquierda |
| 7 | `<` `<=` `>` `>=` | Izquierda |
| 8 | `==` `!=` | Izquierda |
| 9 | `y` | Izquierda |
| 10 | `o` | Izquierda |
| 11 | `=` `+=` `-=` `*=` `/=` `%=` | Derecha |

## Literales

```bsk
# Enteros
42          -17         1_000_000   0xFF        0b1010      0o755

# Reales
3.14        -2.5        1.5e10      1_000.50

# Texto
"hola"      "línea 1\nlínea 2"      "🐍"        "con \"comillas\""

# Booleanos
verdadero   falso

# Nulo
nulo

# Colecciones
[1, 2, 3]           # lista/arreglo
["a", "b", "c"]     # lista<texto>
```

## Declaraciones

### Variables
```bsk
sea nombre = valor              # Mutable, inferido
var nombre: tipo = valor        # Mutable, explícito
const NOMBRE = valor            # Inmutable, compile-time
```

### Funciones
```bsk
funcion nombre(param: tipo, ...) -> tipo_retorno {
  cuerpo
  retornar valor
}

# Retorno implícito (última expresión)
funcion suma(a: entero, b: entero) -> entero {
  a + b
}
```

### Tipos
```bsk
tipo Nombre = tipo_existente           # Alias
tipo Nombre = { campo: tipo, ... }     # Struct
tipo Nombre = | Variante1 { ... } | Variante2 { ... }  # Enum/ADT
tipo Nombre<T> = ...                   # Genérico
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

## Control de flujo

### Condicional
```bsk
si condicion {
  # ...
} sino si otra_condicion {
  # ...
} sino {
  # ...
}

# Como expresión
sea x = si cond { 1 } sino { 2 }
```

### Bucles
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

### Manejo de errores
```bsk
intentar {
  codigo_riesgoso()
} rescatar e {
  manejo_error(e)
} finalmente {
  limpieza()
}
```

## Módulos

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

## Concurrencia

```bsk
sea tarea = iniciar_tarea(funcion() { ... })
sea resultado = esperar_tarea(tarea)

sea canal = crear_canal(capacidad?)
enviar(canal, valor)
sea valor = recibir(canal)
cerrar_canal(canal)
```

## Comentarios

```bsk
# Comentario de línea
# Varios
# líneas
```

## Extensiones de archivo

| Extensión | Estado |
|-----------|--------|
| `.bsk` | **Canónica** |
| `.nexo` | Legada (advertencia) |
| `.nx` | No soportada (exit code 2) |