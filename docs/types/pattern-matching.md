---
sidebar_position: 9
title: 'Pattern matching (coincidir)'
description: 'Referencia de coincidir en BASILISCO 0.8.2: sintaxis, patrones soportados, desestructuración y notas de exhaustividad'
---

# Pattern matching (`coincidir`)

`coincidir` evalúa una expresión ("scrutinee") y ejecuta el brazo cuyo patrón coincide.

> **Estado:** Experimental (0.8.x). Sintaxis y cobertura verificadas contra tests del repo (`s8_pattern_matching`).

## Sintaxis

```bsk
coincidir <expr> {
  <patron> => <expresion>,
  <patron> => <expresion>,
  _ => <expresion>,
}
```

- Los brazos se separan por comas (se permite coma final).
- Cada brazo tiene la forma `patron => expresion`.
- Se evalúa en orden; aplica el primer patrón que coincide.

## Patrones soportados (v1, verificados)

| Patrón | Ejemplo | Notas |
|---|---|---|
| Literal entero | `1 => ...` | Coincide con valor entero. |
| Literal texto | `"hola" => ...` | Coincide con texto. |
| Literal lógico | `verdadero => ...` | `verdadero`/`falso`. |
| Comodín | `_ => ...` | Coincide con cualquier valor. |
| Binding (variable) | `v => v + 1` | Liga el valor a un nombre. |
| Variante de enum | `Opcion.Alguno(v) => v` | Desestructura variante. |
| Variante sin payload | `Opcion.Ninguno => 0` | Variante simple. |
| Struct (desestructuración) | `Punto { x, y } => x + y` | Liga campos. |

## Ejemplos

### Literales + comodín

```bsk
funcion main() -> entero {
  var x: entero = 2
  retornar coincidir x {
    1 => 10,
    2 => 20,
    _ => 0,
  }
}
```

### Binding y primer match

```bsk
funcion main() -> entero {
  var x: entero = 5
  retornar coincidir x {
    5 => 1,
    v => v + 10,
  }
}
```

### Enums / ADTs

```bsk
enumeracion Opcion {
  Ninguno,
  Alguno(entero),
}

funcion main() -> entero {
  sea a = Opcion.Alguno(9)
  retornar coincidir a {
    Opcion.Ninguno => 0,
    Opcion.Alguno(v) => v,
  }
}
```

### Desestructuración de struct

```bsk
estructura Punto { x: entero, y: entero }

funcion main() -> entero {
  sea p = Punto { x: 2, y: 3 }
  retornar coincidir p {
    Punto { x, y } => x + y,
  }
}
```

## Exhaustividad y errores

- El compilador/analizador puede reportar no-exhaustividad (`NonExhaustiveMatch`) cuando faltan casos.
- Patrón no soportado: error de patrón no soportado (v1).
- Usa `_` como rama por defecto cuando corresponda.

## Notas

- `coincidir` es una expresión (puede retornar valor).
- La cobertura puede variar por motor para casos avanzados; valida con `basilisco analizar` y pruebas en VM/Tree-Walk.
