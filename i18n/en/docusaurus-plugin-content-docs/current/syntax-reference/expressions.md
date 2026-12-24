---
sidebar_position: 6
title: 'Expressions'
description: 'BASILISCO 0.8.1 expressions: literals, calls, indexing, field access, grouping, and composition.'
---

# Expressions

An expression produces a value. In BASILISCO, expressions combine to form calculations, call arguments, conditions, and return values.

> **Status:** Basic expressions are stable (v0.4 profile). Some forms (ranges, lambdas, functional methods) depend on experimental features.

## Expression kinds

| Form | Example | Status |
|------|---------|--------|
| Literal | `42`, `"hello"`, `verdadero` | Stable |
| Identifier | `name`, `total` | Stable |
| Call | `sumar(1, 2)` | Stable |
| Indexing | `lista[0]` | Stable (core) |
| Member access | `punto.x` | Experimental/depends on type |
| Grouping | `(a + b) * c` | Stable |
| List literal | `[1, 2, 3]` | Stable (literal syntax) |
| Block/implicit return | last expression in function | Stable (core) |
| Range | `1..=5` | Experimental |

## Literals and identifiers

```bsk
42
3.14
"hello"
verdadero
nulo
nombre_variable
```

An identifier evaluates to the current value of the name in the visible scope.

## Function calls

Call syntax is `name(arguments...)`.

```bsk
funcion doble(n: entero) -> entero {
  retornar n * 2
}

sea resultado = doble(21)
mostrar resultado   # 42
```

### Rules

- Arguments are evaluated before invoking the function.
- Argument count and types must match the signature.
- A call can be used as an expression inside another expression:

```bsk
mostrar doble(10) + doble(5)   # 30
```

## Indexing

Indexing accesses an element by position using `[]`.

```bsk
sea numeros = [10, 20, 30]
mostrar numeros[0]   # 10
mostrar numeros[2]   # 30
```

### Notes

- Indices are 0-based.
- The index must be valid for the collection.
- Out-of-range access is an error at runtime/analysis depending on context.

```bsk
sea letras = ["a", "b", "c"]
sea ultima = letras[2]   # "c"
```

## Field and member access

The `.` operator accesses fields or members.

```bsk
tipo Punto = { x: entero, y: entero }
sea p = Punto { x: 1, y: 2 }
mostrar p.x   # 1
```

It is also used for module/namespace qualified access when applicable:

```bsk
# Conceptual form: modulo.funcion()
# usar "utiles.bsk" como utiles
# utiles.saludar()
```

> `.` availability depends on the type (structs/modules/supported objects). Structs are experimental in 0.8.x.

## Compound expressions

Expressions can be nested using operators and parentheses.

```bsk
sea total = (2 + 3) * 4
sea ok = (total > 10) y (total < 100)
mostrar total
mostrar ok
```

### Evaluation order

- Operator precedence defines the base order (see [Operators](./operators)).
- Use parentheses to make intent explicit.

## Implicit return (last expression)

In a function, the last expression in the block can produce the return value.

```bsk
funcion suma(a: entero, b: entero) -> entero {
  a + b
}

mostrar suma(2, 3)   # 5
```

You can also use `retornar` explicitly:

```bsk
funcion suma2(a: entero, b: entero) -> entero {
  retornar a + b
}
```

## Conditional expressions

`si` can be used as an expression in supported contexts:

```bsk
sea n = 7
sea etiqueta = si n % 2 == 0 { "even" } sino { "odd" }
mostrar etiqueta
```

> This is useful for compact assignments. If readability drops, prefer the statement form.

## Collection expressions

```bsk
sea nums = [1, 2, 3]
sea primero = nums[0]
sea suma = nums[0] + nums[1] + nums[2]
mostrar suma
```

For advanced operations (`filtrar`, `mapear`, `reducir`) see [Collections](../language-guide/collections); those APIs are experimental.

## Common mistakes

| Case | Problem | Fix |
|------|---------|-----|
| `f(1, 2` | Missing closing parenthesis | Complete the call `f(1, 2)` |
| `lista[1,2]` | Invalid index syntax | Use one index: `lista[1]` |
| `objeto.campo` on non-structured type | Field does not exist | Check the type and field name |
| Using expression in wrong context | e.g. calling something that is not a function | Check the identifier's type |
| Relying on complex implicit precedence | Hard to read | Add parentheses |

## See also

- [Operators](./operators)
- [Statements](./statements)
- [Declarations](./declarations)
- [Functions](../language-guide/functions)
