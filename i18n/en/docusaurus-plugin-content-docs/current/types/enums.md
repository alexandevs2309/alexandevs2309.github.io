---
sidebar_position: 6
title: 'Enums and ADTs'
description: 'Enums and algebraic data types in BASILISCO 0.8.1: variants, associated data, and use with coincidir.'
---

# Enums and ADTs

Enums (algebraic data types, ADTs) model a value that can be one of several possible variants.

> **Status:** Experimental (0.8.x). Verify coverage with `basilisco analizar`.

## When to use an enum/ADT

- When a value has mutually exclusive states.
- When each state can carry different data.
- When you want `coincidir` to force handling variants.

## Basic declaration

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno
```

This example defines a generic type with two variants:
- `Algun { valor: T }`: contains a value.
- `Ninguno`: represents absence.

## Variants with data

```bsk
tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }
  | Triangulo { base: real, altura: real }
```

Each variant can have named typed fields.

## Constructing values

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno

sea a = Algun { valor: 42 }
sea b = Ninguno
```

For a shape enum:

```bsk
tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }

sea c = Circulo { radio: 2.0 }
sea r = Rectangulo { ancho: 3.0, alto: 4.0 }
```

## Consuming with `coincidir`

`coincidir` lets you destructure variants.

```bsk
tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }
  | Triangulo { base: real, altura: real }

funcion area(forma: Forma) -> real {
  coincidir forma {
    caso Circulo { radio } => 3.14159 * radio * radio
    caso Rectangulo { ancho, alto } => ancho * alto
    caso Triangulo { base, altura } => (base * altura) / 2.0
  }
}
```

### Exhaustiveness

In the supported subset, the compiler can check that cases cover variants. If a variant is missing, add the corresponding case or a `_` wildcard when it makes sense.

```bsk
coincidir valor {
  caso Algun { valor } => mostrar valor
  caso Ninguno => mostrar "no value"
}
```

## Useful patterns

### Optional values

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno

funcion mostrar_opcional(x: Opcion<entero>) {
  coincidir x {
    caso Algun { valor } => mostrar valor
    caso Ninguno => mostrar "nothing"
  }
}
```

### Modeling domain errors (conceptual)

ADTs are useful for representing results or states. The exact shape of `Resultado`/`Exito`/`Error` depends on your design and available support; use the variant syntax shown above.

## Common mistakes

| Case | Problem | Fix |
|------|---------|-----|
| Forgetting a variant in `coincidir` | Non-exhaustive match | Add the missing case |
| Confusing field names | Pattern doesn't match | Use the same names declared |
| Treating ADTs as stable on all backends | Partial coverage | Test on the target engine |
| Mixing unsupported syntax | Parse/support error | Follow the forms shown in the guide |

## Known limitations (0.8.x)

- Experimental support and variable by engine.
- Advanced matching patterns (complex guards, deep nested patterns) may not be available in all contexts.
- Prefer small examples verified with `basilisco analizar`.

## See also

- [Pattern matching](./pattern-matching)
- [Structs](./structs)
- [Generics](./generics)
