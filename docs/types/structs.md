---
sidebar_position: 5
title: 'Structs'
description: 'Referencia de structs en BASILISCO 0.8.2: declaración, construcción, acceso a campos y métodos'
---

# Structs

> **Estado:** Experimental (0.8.x, subconjunto aprobado por fases). Verifica con `basilisco analizar`.

## Declaración

```bsk
estructura Punto {
  x: entero,
  y: entero,
}
```

- Los campos tienen nombre y tipo.
- La declaración define un tipo nominal.

## Construcción

```bsk
sea p = Punto { x: 2, y: 3 }
```

## Acceso a campos

```bsk
mostrar p.x
```

## Métodos (impl)

Se pueden definir métodos inherentes con `implementar`:

```bsk
estructura Contador { v: entero }

implementar Contador {
  publico funcion inc(yo) -> entero {
    retornar yo.v + 1
  }
}
```

> La sintaxis exacta soportada puede variar por caso; los ejemplos anteriores están alineados con tests del repo.

## Notas

- Structs participan en pattern matching por desestructuración (`Punto { x, y } => ...`).
- Comportamiento de igualdad/trait/mutación: validar según el caso y la versión.
