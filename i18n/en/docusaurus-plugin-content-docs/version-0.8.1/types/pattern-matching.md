---
sidebar_position: 9
title: 'Pattern matching'
description: 'Pattern matching in BASILISCO 0.8.1 with coincidir/caso/defecto: patterns, destructuring, and experimental guards.'
---

# Pattern matching

`coincidir` compares a value against patterns and runs the matching branch.

> **Status:** Experimental (0.8.x). Coverage of advanced patterns and guards may vary by engine.

## Basic syntax

```bsk
coincidir valor {
  caso 1 => mostrar "one"
  caso 2 => mostrar "two"
  caso _ => mostrar "other"
}
```

Parts:
- `coincidir value`: expression/value to evaluate.
- `caso pattern => ...`: branch that runs if the pattern matches.
- `_`: wildcard, matches any value.

## Literal patterns

```bsk
sea n = 2

coincidir n {
  caso 1 => mostrar "one"
  caso 2 => mostrar "two"
  caso _ => mostrar "other"
}
```

## Wildcard and variable

- `_` ignores the value (useful as default case).
- A variable name can capture the matched value.

```bsk
sea n = 99

coincidir n {
  caso 0 => mostrar "zero"
  caso x => mostrar x
}
```

## Variant destructuring (ADTs)

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno

funcion mostrar_opcional(x: Opcion<entero>) {
  coincidir x {
    caso Algun { valor } => mostrar valor
    caso Ninguno => mostrar "nothing"
  }
}
```

It also works with more complex enums:

```bsk
tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }

funcion describir(f: Forma) {
  coincidir f {
    caso Circulo { radio } => mostrar radio
    caso Rectangulo { ancho, alto } => mostrar ancho
  }
}
```

## Guards (experimental)

A guard adds an extra condition to the pattern:

```bsk
coincidir x {
  caso n si n > 0 => mostrar "positive"
  caso n si n < 0 => mostrar "negative"
  caso _ => mostrar "zero"
}
```

> Guards are experimental and may have partial coverage.

## Supported patterns (reference)

| Pattern | Example | Expected status |
|---------|---------|-----------------|
| Literal | `caso 42 => ...` | Experimental |
| Variable | `caso x => ...` | Experimental |
| Wildcard | `caso _ => ...` | Experimental |
| Struct/Enum | `caso Punto { x, y } => ...` | Experimental |
| Range | `caso 1..=10 => ...` | Experimental |
| Tuple | `caso (x, y) => ...` | Experimental (support-dependent) |
| Guard | `caso x si x > 0 => ...` | Experimental |

## Best practices

- Put specific cases before general ones.
- Use `_` as the last case when you want an explicit default.
- Keep branches small; extract logic into functions if it grows.
- Prefer patterns the compiler can check for exhaustiveness.

## Common mistakes

| Case | Problem | Fix |
|------|---------|-----|
| Not covering variants | Incomplete match | Add missing cases or `_` |
| Wrong order | A general case captures earlier | Move general case to the end |
| Complex unsupported guards | Support error | Simplify the guard |
| Misnamed fields when destructuring | No match | Use the type's declared names |

## Known limitations (0.8.x)

- Experimental feature.
- Exact pattern support may vary across engines.
- Use `basilisco analizar` to confirm supported forms.

## See also

- [Enums and ADTs](./enums)
- [Statements](../syntax-reference/statements)
- [Control flow](../language-guide/control-flow)
