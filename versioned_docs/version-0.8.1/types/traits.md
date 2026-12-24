---
sidebar_position: 8
title: 'Traits'
description: 'Traits en BASILISCO 0.8.1: contratos de comportamiento, métodos y uso como restricciones experimentales.'
---

# Traits

Un trait define un contrato de comportamiento: un conjunto de métodos que un tipo puede implementar.

> **Estado:** Experimental (0.8.x). La cobertura de declaración, implementación y bounds es variable.

## Declaración

```bsk
trait Mostrable {
  funcion mostrar_valor(self) -> texto
}
```

Un trait describe qué métodos deben existir, no cómo se implementan.

## Métodos

Los métodos de un trait se declaran con firma. El primer parámetro suele ser `self` para representar el valor receptor.

```bsk
trait Nombrable {
  funcion nombre(self) -> texto
}
```

### Qué especifica una firma

- Nombre del método (`nombre`).
- Parámetros (`self` y otros si aplica).
- Tipo de retorno (`-> texto`).

## Implementación (conceptual)

La referencia del lenguaje reserva `implementa` para implementar traits. La forma general esperada es:

```bsk
# Forma conceptual
# impl Mostrable for MiTipo {
#   funcion mostrar_valor(self) -> texto { ... }
# }
```

En la documentación de referencia también aparece la palabra clave `implementa`. Como esta característica es experimental, confirma la sintaxis exacta soportada por tu motor/backend antes de usarla.

## Traits como restricciones de genéricos

Los traits pueden usarse para limitar tipos genéricos a aquellos que cumplen un contrato.

```bsk
# Forma conceptual
# funcion imprimir<T: Mostrable>(x: T) {
#   mostrar x.mostrar_valor()
# }
```

Esto permite polimorfismo acotado: no cualquier `T`, solo un `T` que implemente el trait requerido.

## Casos de uso

- Definir comportamiento común (`Mostrable`, `Comparable`, `Serializable`).
- Restringir genéricos a tipos con capacidades concretas.
- Separar interfaz de implementación.

## Buenas prácticas

- Mantén traits pequeños y cohesionados.
- Nombra el trait por la capacidad que representa.
- Prefiere métodos con contratos claros y tipos explícitos.
- No asumas soporte completo de traits avanzados en 0.8.x.

## Errores comunes

| Caso | Problema | Corrección |
|------|----------|------------|
| Llamar método no definido por el trait | Contrato insuficiente | Añade el método al trait o usa otro trait |
| Implementación incompleta | Falta método requerido | Implementa todos los métodos del trait |
| Asumir dispatch/soporte completo | Feature experimental | Verifica con `basilisco analizar` |
| Bounds complejos sin soporte | Error de compilación | Simplifica el diseño |

## Limitaciones conocidas (0.8.x)

- Declaración/implementación experimental.
- Cobertura parcial en bounds genéricos.
- Puede no estar disponible de forma homogénea en todos los backends.

## Ver también

- [Genéricos](./generics)
- [Structs](./structs)
- [Tipos](./index.md)
