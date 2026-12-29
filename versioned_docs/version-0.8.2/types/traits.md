---
sidebar_position: 8
title: 'Traits / rasgos'
description: 'Referencia de traits (rasgos) en BASILISCO 0.8.2: declaración, implementación y métodos'
---

# Traits / rasgos

> **Estado:** Experimental (0.8.x). Ejemplos alineados con tests del repo.

Un rasgo (trait) define un contrato de métodos.

## Declaración

```bsk
rasgo Sumable {
  funcion sumar(yo, n: entero) -> entero
}
```

## Implementación para un tipo

```bsk
estructura Contador { v: entero }

implementar Sumable para Contador {
  publico funcion sumar(yo, n: entero) -> entero {
    retornar yo.v + n
  }
}
```

## Implementación sobre enum

```bsk
rasgo Valorado { funcion puntos(yo) -> entero }
enumeracion Color { Rojo, Verde, Azul }

implementar Valorado para Color {
  publico funcion puntos(yo) -> entero {
    retornar coincidir yo {
      Color.Rojo => 1,
      Color.Verde => 2,
      Color.Azul => 3,
    }
  }
}
```

## Notas

- `yo` representa el receptor (`self`).
- La resolución de métodos/traits es parte del subconjunto experimental de 0.8.x; valida con tests/`basilisco analizar`.
- Para límites por backend, ver [Matriz de soporte](../runtime/support-matrix.md).
