---
sidebar_position: 7
title: 'Statements'
description: 'BASILISCO 0.8.1 statements: conditionals, loops, return, mostrar, blocks, and error control.'
---

# Statements

A statement performs an action. Unlike an expression, a statement is primarily meant to control flow or produce an effect, not to produce a value.

> **Status:** `si`, `mientras`, `retornar`, and blocks are stable (v0.4 profile). `para cada`, `romper`, `continuar`, and `intentar/rescatar/finalmente` are experimental in 0.8.x.

## Summary

| Statement | Use | Status |
|-----------|-----|--------|
| `si` / `sino si` / `sino` | Conditional branching | Stable |
| `mientras` | Condition loop | Stable |
| `retornar` | Exit a function with a value | Stable |
| `mostrar` | Print a value | Stable |
| Block `{ ... }` | Group statements | Stable |
| `para cada ... en ...` | Iterate over collection/range | Experimental |
| `romper` / `continuar` | Loop control | Experimental |
| `intentar` / `rescatar` / `finalmente` | Error handling | Experimental |

## Blocks

A block groups statements between braces.

```bsk
{
  sea x = 1
  mostrar x
}
```

Rules:
- Braces `{` `}` delimit the block scope.
- No `;` is required at the end of statements.
- Indentation is stylistic, not semantic.

## `si` conditional

```bsk
sea edad = 20

si edad >= 18 {
  mostrar "adult"
}
```

### `sino`

```bsk
si edad >= 18 {
  mostrar "adult"
} sino {
  mostrar "minor"
}
```

### `sino si`

```bsk
sea nota = 85

si nota >= 90 {
  mostrar "excellent"
} sino si nota >= 70 {
  mostrar "good"
} sino {
  mostrar "needs improvement"
}
```

### Valid conditions

The condition must evaluate to `booleano`.

```bsk
# Correct
si verdadero { mostrar "ok" }

# Incorrect (non-boolean type)
# si 1 { mostrar "ok" }
```

## `mientras` loop

Repeats a block while the condition is true.

```bsk
sea i = 0
mientras i < 3 {
  mostrar i
  i = i + 1
}
# 0
# 1
# 2
```

### Precautions

- Make sure the condition changes; otherwise you get an infinite loop.
- Use `mientras` for low-level conditional repetition.

## `para cada` iteration (experimental)

Iterates over collections or ranges.

```bsk
sea frutas = ["apple", "banana", "cherry"]

para cada fruta en frutas {
  mostrar fruta
}
```

With index (when supported by the engine):

```bsk
para cada i, fruta en frutas {
  mostrar i
  mostrar fruta
}
```

With ranges:

```bsk
para cada i en 1..=3 {
  mostrar i
}
```

> `para cada` is experimental in 0.8.x. Verify coverage with `basilisco analizar`.

## `romper` and `continuar` (experimental)

```bsk
para cada i en 1..=10 {
  si i == 5 { romper }
  mostrar i
}
# 1 2 3 4
```

```bsk
para cada i en 1..=5 {
  si i == 3 { continuar }
  mostrar i
}
# 1 2 4 5
```

Notes:
- `romper` ends the current loop.
- `continuar` jumps to the next iteration.
- Their support is tied to experimental iteration.

## `retornar`

Exits the current function. It can return a value.

```bsk
funcion maximo(a: entero, b: entero) -> entero {
  si a > b {
    retornar a
  }
  retornar b
}
```

### Early return

```bsk
funcion dividir(a: real, b: real) -> real {
  si b == 0.0 {
    retornar 0.0
  }
  retornar a / b
}
```

If a function declares a return type, the returned value must be compatible.

## `mostrar`

Prints a value to standard output.

```bsk
mostrar "hello"
mostrar 42
mostrar verdadero
```

- Accepts expressions: `mostrar 2 + 2`.
- Useful for examples, scripts, and diagnostics.

## Error handling (experimental)

```bsk
intentar {
  # risky operation
  error "something went wrong"
} rescatar e {
  mostrar e
} finalmente {
  mostrar "cleanup"
}
```

### Expected semantics

- `intentar`: runs the protected block.
- `rescatar e`: catches the error and binds it to `e`.
- `finalmente`: runs at the end for cleanup.
- `error`: signals an error.

> This construct is experimental in 0.8.x. Do not assume full parity across all engines.

## Statements and expressions

Some constructs can appear as an expression or statement depending on context (for example `si` as an expression). When used as a statement, its purpose is to control flow:

```bsk
# si as statement
si verdadero {
  mostrar "ok"
}

# si as expression (when applicable)
sea etiqueta = si verdadero { "ok" } sino { "no" }
```

## Common mistakes

| Case | Problem | Fix |
|------|---------|-----|
| Missing braces | `si x > 0 mostrar x` | `si x > 0 { mostrar x }` |
| Non-boolean condition | `si 1 { ... }` | Use a comparison: `si x == 1 { ... }` |
| `retornar` outside a function | No function to exit | Use it inside `funcion` |
| Infinite loop | Condition never changes | Update state inside the loop |
| Using `para cada` on unsupported engine | Support failure | Verify with `basilisco analizar` |

## See also

- [Control flow (guide)](../language-guide/control-flow)
- [Error handling (guide)](../language-guide/error-handling)
- [Expressions](./expressions)
