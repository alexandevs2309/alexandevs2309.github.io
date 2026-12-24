---
sidebar_position: 7
title: 'Genéricos'
description: 'Genéricos en BASILISCO 0.8.1: parámetros de tipo, funciones y tipos genéricos, con estado experimental.'
---

# Genéricos

Los genéricos permiten escribir funciones y tipos que funcionan con múltiples tipos de datos manteniendo seguridad de tipos.

> **Estado:** Experimental (0.8.x). La monomorfización y cobertura pueden variar por motor.

## Idea principal

En lugar de duplicar código para `entero`, `texto`, etc., se usa un parámetro de tipo como `T`.

```bsk
funcion identidad<T>(x: T) -> T {
  retornar x
}
```

`T` se sustituye por un tipo concreto cuando la función se usa.

## Funciones genéricas

```bsk
funcion identidad<T>(x: T) -> T {
  retornar x
}

mostrar identidad(42)
mostrar identidad("hola")
```

### Múltiples parámetros de tipo

La sintaxis admite más de un parámetro de tipo cuando el diseño lo requiere:

```bsk
# Forma conceptual
# funcion combinar<A, B>(a: A, b: B) -> ...
```

> Usa esta forma solo si la verificas en tu motor objetivo.

## Tipos genéricos

Los tipos también pueden parametrizarse.

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno
```

Uso con colecciones tipadas:

```bsk
sea numeros: lista<entero> = [1, 2, 3]
```

## Restricciones (bounds)

Las restricciones con traits permiten exigir capacidades al tipo genérico.

```bsk
# Forma conceptual mostrada por la referencia
# funcion imprimir<T: Mostrable>(x: T) { ... }
```

La sintaxis `donde` también está reservada para restricciones. La cobertura de bounds es parcial/experimental.

## Monomorfización

En la implementación de BASILISCO, los genéricos se resuelven mediante monomorfización: el compilador genera especializaciones para los tipos concretos usados.

Implicaciones prácticas:
- Buen rendimiento en el código especializado.
- Puede aumentar el tamaño del código generado si hay muchas instanciaciones.
- Los errores de tipo suelen aparecer al instanciar o analizar el uso concreto.

## Ejemplos prácticos

### Contenedor opcional

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno

sea tal_vez = Algun { valor: 10 }
sea nada = Ninguno
```

### Función identidad

```bsk
funcion identidad<T>(x: T) -> T {
  retornar x
}

sea n = identidad(99)
sea s = identidad("texto")
```

## Errores comunes

| Caso | Problema | Corrección |
|------|----------|------------|
| Tipo incompatible al usar `T` | El valor no cumple el contrato | Revisa la firma y el uso |
| Asumir traits bounds completos | Cobertura parcial | Prueba el bound específico |
| Usar genéricos en backend no soportado | Error de soporte | Verifica con `basilisco analizar` |
| Sobregeneralizar | Código difícil de leer | Usa genéricos solo cuando aporten valor |

## Limitaciones conocidas (0.8.x)

- Característica experimental.
- La cobertura de restricciones (`trait bounds`, `donde`) puede ser parcial.
- No todos los motores/backends tienen el mismo nivel de soporte.

## Ver también

- [Traits](./traits)
- [Enums y ADTs](./enums)
- [Listas](./lists)
