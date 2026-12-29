---
sidebar_position: 7
title: 'Genéricos'
description: 'Referencia de genéricos en BASILISCO 0.8.2: parámetros de tipo y uso en structs/enums/funciones (subconjunto experimental)'
---

# Genéricos

> **Estado:** Experimental (0.8.x, Fase 07 cerrada en gobernanza; cobertura por motor/subconjunto).

BASILISCO soporta parámetros de tipo genéricos en el subconjunto 0.8.x.

## Sintaxis básica

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno
```

```bsk
funcion identidad<T>(x: T) -> T {
  retornar x
}
```

> La sintaxis exacta disponible depende de la feature/versión; usa los ejemplos validados por el repo y `basilisco analizar`.

## Uso

- En ADTs: `Opcion<T>`.
- En funciones: parámetros de tipo `<T>`.
- Las restricciones/bounds avanzadas pueden estar limitadas al subconjunto soportado.

## Notas

- Monomorfización/validación forman parte del pipeline 0.8.x, pero la cobertura es por subconjunto.
- Verifica con `basilisco analizar` y pruebas en VM/Tree-Walk.
- Ver [Matriz de soporte](../runtime/support-matrix.md).
