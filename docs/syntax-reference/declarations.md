---
sidebar_position: 5
title: 'Declaraciones'
description: 'Declaraciones en BASILISCO 0.8.1: variables, constantes, funciones, tipos, traits y visibilidad.'
---

# Declaraciones

Las declaraciones introducen nombres en un ámbito: variables, constantes, funciones, tipos y contratos.

> **Estado:** `sea`, `var`, `const`, `funcion` y `publico` son parte del núcleo estable. `tipo` (struct/enum/ADT/generic) y `trait`/`implementa` son experimentales en 0.8.x.

## Resumen

| Declaración | Forma | Estado |
|-------------|-------|--------|
| Variable inferida | `sea nombre = valor` | Estable |
| Variable tipada | `var nombre: tipo = valor` | Estable |
| Constante | `const NOMBRE = valor` | Estable |
| Función | `funcion nombre(...) -> tipo { ... }` | Estable |
| Tipo/alias/struct/enum | `tipo Nombre = ...` | Experimental |
| Trait | `trait Nombre { ... }` | Experimental |
| Visibilidad pública | `publico ...` | Estable |

## Variables con `sea`

`sea` declara una variable mutable con tipo inferido por el compilador.

```bsk
sea nombre = "Basilisco"
sea edad = 3
sea activo = verdadero

edad = edad + 1
mostrar edad
```

### Cuándo usar `sea`

- Cuando el tipo es obvio por el valor inicial.
- Para variables locales de código cotidiano.
- Cuando necesitas mutabilidad.

## Variables con `var`

`var` declara una variable mutable con anotación de tipo explícita.

```bsk
var nombre: texto = "Basilisco"
var contador: entero = 0
var precio: real = 19.99
```

### Cuándo usar `var`

- En APIs o código donde el tipo explícito mejora la lectura.
- Cuando el valor inicial no hace obvio el tipo.
- Cuando quieres fijar el contrato de tipo desde la declaración.

## Constantes con `const`

`const` declara un nombre inmutable cuyo valor debe conocerse en tiempo de compilación.

```bsk
const PI = 3.14159265359
const MAX_INTENTOS = 3
const NOMBRE_APP = "MiApp"
```

### Reglas

- No se puede reasignar una constante.
- Debe inicializarse al declararse.
- Usa nombres en mayúsculas por convención para constantes globales.

```bsk
const LIMITE = 10
# LIMITE = 20   # Error: constante inmutable
```

## Funciones

Las funciones se declaran con `funcion`.

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}
```

### Partes de una función

| Parte | Ejemplo | Descripción |
|-------|---------|-------------|
| Nombre | `sumar` | Identificador de la función |
| Parámetros | `(a: entero, b: entero)` | Entradas tipadas |
| Retorno | `-> entero` | Tipo de salida |
| Cuerpo | `{ ... }` | Bloque de sentencias/expresiones |

### Retorno explícito e implícito

```bsk
funcion doble(n: entero) -> entero {
  retornar n * 2
}

funcion triple(n: entero) -> entero {
  n * 3
}
```

### Función sin valor útil de retorno

Cuando una función solo realiza efectos (como imprimir), puede omitir un retorno explícito.

```bsk
funcion saludar(nombre: texto) {
  mostrar "Hola, " + nombre
}
```

## Visibilidad con `publico`

`publico` expone un símbolo fuera del módulo.

```bsk
publico funcion api() -> texto {
  retornar "ok"
}

publico const VERSION = "0.8.1"
```

Los símbolos no marcados como `publico` se consideran internos al módulo (comportamiento por defecto).

## Tipos con `tipo` (experimental)

`tipo` permite definir alias, structs y enums/ADTs.

### Alias

```bsk
tipo Entero = entero
```

### Struct

```bsk
tipo Punto = { x: entero, y: entero }

sea p = Punto { x: 1, y: 2 }
mostrar p.x
```

### Enum / ADT

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno
```

### Genéricos

```bsk
funcion identidad<T>(x: T) -> T {
  retornar x
}
```

> Las declaraciones de tipos avanzados son experimentales en 0.8.x y su cobertura varía por motor.

## Traits (experimental)

Un trait declara un contrato de métodos.

```bsk
trait Mostrable {
  funcion mostrar_valor(self) -> texto
}
```

La implementación concreta depende del soporte del motor en 0.8.x.

## Buenas prácticas

- Prefiere `const` para valores que no cambian.
- Usa `var`/anotaciones explícitas en fronteras públicas (APIs, funciones exportadas).
- Mantén nombres descriptivos en español: `calcular_total`, `contar_usuarios`.
- Evita nombres que choquen con palabras clave.
- Declara cerca del uso, pero no sacrifiques claridad.

## Errores comunes

| Caso | Problema | Corrección |
|------|----------|------------|
| `const X` | Falta valor | `const X = 1` |
| `sea n: entero = "hola"` | Tipo incompatible | Ajusta tipo o valor |
| Reasignar `const` | Inmutabilidad violada | Usa `sea`/`var` |
| Olvidar `-> tipo` en función tipada | Contrato incompleto | Declara el retorno |
| Usar `tipo`/`trait` como si fueran estables | Cobertura parcial | Marca/valida como experimental |

## Ver también

- [Variables y tipos (guía)](../language-guide/variables-types)
- [Funciones (guía)](../language-guide/functions)
- [Tipos](../types/)
