---
sidebar_position: 7
title: 'Sentencias'
description: 'Sentencias de BASILISCO 0.8.1: condicionales, bucles, retorno, mostrar, bloques y control de errores.'
---

# Sentencias

Una sentencia ejecuta una acción. A diferencia de una expresión, una sentencia no está pensada principalmente para producir un valor, sino para controlar el flujo o producir un efecto.

> **Estado:** `si`, `mientras`, `retornar` y bloques son estables (perfil v0.4). `para cada`, `romper`, `continuar` e `intentar/rescatar/finalmente` son experimentales en 0.8.x.

## Resumen

| Sentencia | Uso | Estado |
|-----------|-----|--------|
| `si` / `sino si` / `sino` | Ramificación condicional | Estable |
| `mientras` | Bucle por condición | Estable |
| `retornar` | Salir de función con valor | Estable |
| `mostrar` | Imprimir un valor | Estable |
| Bloque `{ ... }` | Agrupar sentencias | Estable |
| `para cada ... en ...` | Iteración sobre colección/rango | Experimental |
| `romper` / `continuar` | Control de bucle | Experimental |
| `intentar` / `rescatar` / `finalmente` | Manejo de errores | Experimental |

## Bloques

Un bloque agrupa sentencias entre llaves.

```bsk
{
  sea x = 1
  mostrar x
}
```

Reglas:
- Las llaves `{` `}` delimitan el alcance del bloque.
- No se requiere `;` al final de las sentencias.
- La indentación es estilística, no semántica.

## Condicional `si`

```bsk
sea edad = 20

si edad >= 18 {
  mostrar "mayor de edad"
}
```

### `sino`

```bsk
si edad >= 18 {
  mostrar "mayor de edad"
} sino {
  mostrar "menor de edad"
}
```

### `sino si`

```bsk
sea nota = 85

si nota >= 90 {
  mostrar "excelente"
} sino si nota >= 70 {
  mostrar "bueno"
} sino {
  mostrar "necesita mejora"
}
```

### Condiciones válidas

La condición debe evaluar a `booleano`.

```bsk
# Correcto
si verdadero { mostrar "ok" }

# Incorrecto (tipo no booleano)
# si 1 { mostrar "ok" }
```

## Bucle `mientras`

Repite un bloque mientras la condición sea verdadera.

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

### Precauciones

- Asegura que la condición cambie; de lo contrario habrá un bucle infinito.
- Usa `mientras` para repetición condicional de bajo nivel.

## Iteración `para cada` (experimental)

Itera sobre colecciones o rangos.

```bsk
sea frutas = ["manzana", "banana", "cereza"]

para cada fruta en frutas {
  mostrar fruta
}
```

Con índice (cuando esté soportado por el motor):

```bsk
para cada i, fruta en frutas {
  mostrar i
  mostrar fruta
}
```

Con rangos:

```bsk
para cada i en 1..=3 {
  mostrar i
}
```

> `para cada` es experimental en 0.8.x. Verifica cobertura con `basilisco analizar`.

## `romper` y `continuar` (experimental)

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

Notas:
- `romper` termina el bucle actual.
- `continuar` salta al siguiente ciclo.
- Su soporte está ligado a la iteración experimental.

## `retornar`

Sale de la función actual. Puede devolver un valor.

```bsk
funcion maximo(a: entero, b: entero) -> entero {
  si a > b {
    retornar a
  }
  retornar b
}
```

### Retorno temprano

```bsk
funcion dividir(a: real, b: real) -> real {
  si b == 0.0 {
    retornar 0.0
  }
  retornar a / b
}
```

Si una función declara tipo de retorno, el valor retornado debe ser compatible.

## `mostrar`

Imprime un valor en la salida estándar.

```bsk
mostrar "hola"
mostrar 42
mostrar verdadero
```

- Acepta expresiones: `mostrar 2 + 2`.
- Es útil para ejemplos, scripts y diagnósticos.

## Manejo de errores (experimental)

```bsk
intentar {
  # operación riesgosa
  error "algo salió mal"
} rescatar e {
  mostrar e
} finalmente {
  mostrar "limpieza"
}
```

### Semántica esperada

- `intentar`: ejecuta el bloque protegido.
- `rescatar e`: captura el error y lo vincula al nombre `e`.
- `finalmente`: se ejecuta al final para limpieza.
- `error`: señala un error.

> Esta construcción es experimental en 0.8.x. No asumas paridad completa entre todos los motores.

## Sentencias y expresiones

Algunas construcciones pueden aparecer en forma de expresión o de sentencia según contexto (por ejemplo `si` como expresión). Cuando se use como sentencia, su propósito es controlar el flujo:

```bsk
# si como sentencia
si verdadero {
  mostrar "ok"
}

# si como expresión (cuando aplica)
sea etiqueta = si verdadero { "ok" } sino { "no" }
```

## Errores comunes

| Caso | Problema | Corrección |
|------|----------|------------|
| Olvidar llaves | `si x > 0 mostrar x` | `si x > 0 { mostrar x }` |
| Condición no booleana | `si 1 { ... }` | Usa una comparación: `si x == 1 { ... }` |
| `retornar` fuera de función | No hay función que terminar | Úsalo dentro de `funcion` |
| Bucle infinito | Condición nunca cambia | Actualiza el estado dentro del bucle |
| Usar `para cada` en motor no soportado | Falla de soporte | Verifica con `basilisco analizar` |

## Ver también

- [Control de flujo (guía)](../language-guide/control-flow)
- [Manejo de errores (guía)](../language-guide/error-handling)
- [Expresiones](./expressions)
