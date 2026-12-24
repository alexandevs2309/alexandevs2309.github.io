---
sidebar_position: 5
title: 'Declarations'
description: 'BASILISCO 0.8.1 declarations: variables, constants, functions, types, traits, and visibility.'
---

# Declarations

Declarations introduce names into a scope: variables, constants, functions, types, and contracts.

> **Status:** `sea`, `var`, `const`, `funcion`, and `publico` are part of the stable core. `tipo` (struct/enum/ADT/generic) and `trait`/`implementa` are experimental in 0.8.x.

## Summary

| Declaration | Form | Status |
|-------------|------|--------|
| Inferred variable | `sea name = value` | Stable |
| Typed variable | `var name: type = value` | Stable |
| Constant | `const NAME = value` | Stable |
| Function | `funcion name(...) -> type { ... }` | Stable |
| Type/alias/struct/enum | `tipo Name = ...` | Experimental |
| Trait | `trait Name { ... }` | Experimental |
| Public visibility | `publico ...` | Stable |

## Variables with `sea`

`sea` declares a mutable variable with a type inferred by the compiler.

```bsk
sea nombre = "Basilisco"
sea edad = 3
sea activo = verdadero

edad = edad + 1
mostrar edad
```

### When to use `sea`

- When the type is obvious from the initial value.
- For everyday local variables.
- When you need mutability.

## Variables with `var`

`var` declares a mutable variable with an explicit type annotation.

```bsk
var nombre: texto = "Basilisco"
var contador: entero = 0
var precio: real = 19.99
```

### When to use `var`

- In APIs or code where explicit types improve readability.
- When the initial value does not make the type obvious.
- When you want to fix the type contract at declaration time.

## Constants with `const`

`const` declares an immutable name whose value must be known at compile time.

```bsk
const PI = 3.14159265359
const MAX_INTENTOS = 3
const NOMBRE_APP = "MiApp"
```

### Rules

- A constant cannot be reassigned.
- It must be initialized when declared.
- Uppercase names are the convention for global constants.

```bsk
const LIMITE = 10
# LIMITE = 20   # Error: immutable constant
```

## Functions

Functions are declared with `funcion`.

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}
```

### Parts of a function

| Part | Example | Description |
|------|---------|-------------|
| Name | `sumar` | Function identifier |
| Parameters | `(a: entero, b: entero)` | Typed inputs |
| Return | `-> entero` | Output type |
| Body | `{ ... }` | Block of statements/expressions |

### Explicit and implicit return

```bsk
funcion doble(n: entero) -> entero {
  retornar n * 2
}

funcion triple(n: entero) -> entero {
  n * 3
}
```

### Function without a useful return value

When a function only performs effects (like printing), it can omit an explicit return.

```bsk
funcion saludar(nombre: texto) {
  mostrar "Hello, " + nombre
}
```

## Visibility with `publico`

`publico` exposes a symbol outside the module.

```bsk
publico funcion api() -> texto {
  retornar "ok"
}

publico const VERSION = "0.8.1"
```

Symbols not marked as `publico` are internal to the module by default.

## Types with `tipo` (experimental)

`tipo` defines aliases, structs, and enums/ADTs.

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

### Generics

```bsk
funcion identidad<T>(x: T) -> T {
  retornar x
}
```

> Advanced type declarations are experimental in 0.8.x and coverage varies by engine.

## Traits (experimental)

A trait declares a method contract.

```bsk
trait Mostrable {
  funcion mostrar_valor(self) -> texto
}
```

Concrete implementation depends on engine support in 0.8.x.

## Best practices

- Prefer `const` for values that do not change.
- Use `var`/explicit annotations at public boundaries (APIs, exported functions).
- Keep descriptive names.
- Avoid names that clash with keywords.
- Declare near use, but not at the cost of clarity.

## Common mistakes

| Case | Problem | Fix |
|------|---------|-----|
| `const X` | Missing value | `const X = 1` |
| `sea n: entero = "hello"` | Incompatible type | Adjust type or value |
| Reassigning `const` | Immutability violated | Use `sea`/`var` |
| Missing `-> type` in typed function | Incomplete contract | Declare the return type |
| Treating `tipo`/`trait` as stable | Partial coverage | Mark/validate as experimental |

## See also

- [Variables and types (guide)](../language-guide/variables-types)
- [Functions (guide)](../language-guide/functions)
- [Types](../types/)
