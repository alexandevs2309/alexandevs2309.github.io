---
sidebar_position: 6
title: 'Expresiones'
description: 'Expresiones en BASILISCO 0.8.1: literales, llamadas, indexación, acceso a campos, agrupación y composición.'
---

# Expresiones

Una expresión produce un valor. En BASILISCO las expresiones se combinan para formar cálculos, argumentos de llamadas, condiciones y valores de retorno.

> **Estado:** Las expresiones básicas son estables (perfil v0.4). Algunas formas (rangos, lambdas, métodos funcionales) dependen de características experimentales.

## Tipos de expresiones

| Forma | Ejemplo | Estado |
|-------|---------|--------|
| Literal | `42`, `"hola"`, `verdadero` | Estable |
| Identificador | `nombre`, `total` | Estable |
| Llamada | `sumar(1, 2)` | Estable |
| Indexación | `lista[0]` | Estable (núcleo) |
| Acceso a miembro | `punto.x` | Experimental/según tipo |
| Agrupación | `(a + b) * c` | Estable |
| Lista literal | `[1, 2, 3]` | Estable (sintaxis literal) |
| Bloque/retorno implícito | última expresión de función | Estable (núcleo) |
| Rango | `1..=5` | Experimental |

## Literales e identificadores

```bsk
42
3.14
"hola"
verdadero
nulo
nombre_variable
```

Un identificador evalúa al valor actual del nombre en el ámbito visible.

## Llamadas a función

La sintaxis de llamada es `nombre(argumentos...)`.

```bsk
funcion doble(n: entero) -> entero {
  retornar n * 2
}

sea resultado = doble(21)
mostrar resultado   # 42
```

### Reglas

- Los argumentos se evalúan antes de invocar la función.
- El número y tipo de argumentos deben coincidir con la firma.
- Una llamada puede usarse como expresión dentro de otra expresión:

```bsk
mostrar doble(10) + doble(5)   # 30
```

## Indexación

La indexación accede a un elemento por posición usando `[]`.

```bsk
sea numeros = [10, 20, 30]
mostrar numeros[0]   # 10
mostrar numeros[2]   # 30
```

### Notas

- Los índices son base 0.
- El índice debe ser válido para la colección.
- Acceder fuera de rango es un error en tiempo de ejecución/análisis según contexto.

```bsk
sea letras = ["a", "b", "c"]
sea ultima = letras[2]   # "c"
```

## Acceso a campos y miembros

El operador `.` accede a campos o miembros.

```bsk
tipo Punto = { x: entero, y: entero }
sea p = Punto { x: 1, y: 2 }
mostrar p.x   # 1
```

También se usa para acceso calificado por módulo/namespace cuando aplica:

```bsk
# Forma conceptual: modulo.funcion()
# usar "utiles.bsk" como utiles
# utiles.saludar()
```

> La disponibilidad de acceso por `.` depende del tipo (structs/módulos/objetos soportados). Los structs son experimentales en 0.8.x.

## Expresiones compuestas

Las expresiones se pueden anidar usando operadores y paréntesis.

```bsk
sea total = (2 + 3) * 4
sea ok = (total > 10) y (total < 100)
mostrar total
mostrar ok
```

### Orden de evaluación

- La precedencia de operadores define el orden base (ver [Operadores](./operators)).
- Usa paréntesis para dejar explícita la intención.

## Retorno implícito (última expresión)

En una función, la última expresión del bloque puede producir el valor de retorno.

```bsk
funcion suma(a: entero, b: entero) -> entero {
  a + b
}

mostrar suma(2, 3)   # 5
```

También puedes usar `retornar` de forma explícita:

```bsk
funcion suma2(a: entero, b: entero) -> entero {
  retornar a + b
}
```

## Expresiones condicionales

`si` puede usarse como expresión en contextos soportados por el lenguaje:

```bsk
sea n = 7
sea etiqueta = si n % 2 == 0 { "par" } sino { "impar" }
mostrar etiqueta
```

> Esta forma es útil para asignaciones compactas. Si la legibilidad baja, prefiere la forma de sentencia.

## Expresiones con colecciones

```bsk
sea nums = [1, 2, 3]
sea primero = nums[0]
sea suma = nums[0] + nums[1] + nums[2]
mostrar suma
```

Para operaciones avanzadas (`filtrar`, `mapear`, `reducir`) ver [Colecciones](../language-guide/collections); esas APIs son experimentales.

## Errores comunes

| Caso | Problema | Corrección |
|------|----------|------------|
| `f(1, 2` | Falta cerrar paréntesis | Completa la llamada `f(1, 2)` |
| `lista[1,2]` | Sintaxis de índice inválida | Usa un índice: `lista[1]` |
| `objeto.campo` en tipo no estructurado | Campo inexistente | Verifica el tipo y el nombre del campo |
| Usar expresión fuera de contexto | Por ejemplo, llamar algo que no es función | Revisa el tipo del identificador |
| Confiar en precedencia implícita compleja | Dificulta lectura | Agrega paréntesis |

## Ver también

- [Operadores](./operators)
- [Sentencias](./statements)
- [Declaraciones](./declarations)
- [Funciones](../language-guide/functions)
