---
sidebar_position: 6
title: 'Enums y ADTs'
description: 'Referencia de enums/ADTs en BASILISCO 0.8.2: variantes, payload, construcción y uso con coincidir'
---

# Enums y ADTs

> **Estado:** Experimental (0.8.x). Sintaxis verificada contra tests del repo.

Los enums (ADTs) modelan un valor que puede ser una de varias variantes.

## Declaración

```bsk
enumeracion Opcion {
  Ninguno,
  Alguno(entero),
}
```

- Variantes sin payload: `Ninguno`.
- Variantes con payload: `Alguno(entero)`.

## Construcción

```bsk
sea a = Opcion.Alguno(9)
sea b = Opcion.Ninguno
```

## Uso con `coincidir`

```bsk
funcion valor_o(op: entero, defecto: entero) -> entero {
  retornar coincidir op {
    0 => defecto,
    v => v,
  }
}
```

Con variantes:

```bsk
retornar coincidir a {
  Opcion.Ninguno => 0,
  Opcion.Alguno(v) => v,
}
```

## Métodos sobre enums

```bsk
enumeracion Opcion { Ninguno, Alguno(entero) }

implementar Opcion {
  publico funcion valor_o(yo, defecto: entero) -> entero {
    retornar coincidir yo {
      Opcion.Ninguno => defecto,
      Opcion.Alguno(v) => v,
    }
  }
}
```

## Notas

- Verifica exhaustividad al usar `coincidir`.
- La cobertura por motor/backend debe validarse (VM/Tree-Walk prioridad).
