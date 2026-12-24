---
sidebar_position: 8
title: 'Funciones'
description: 'Definir funciones con parámetros tipados, retorno y recursión.'
---

# Capítulo 8: Funciones

> **Estado:** Estable (perfil v0.4)

## Objetivo

Definir funciones con parámetros tipados, retorno y recursión.

## Explicación

Firma: `funcion nombre(a: tipo) -> tipo { retornar valor }`. La última expresión sin `retornar` también retorna en el subconjunto soportado. Las funciones pueden llamarse a sí mismas (recursión), sin optimización de cola garantizada.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
funcion factorial(n: entero) -> entero {
  si n <= 1 { retornar 1 }
  retornar n * factorial(n - 1)
}
mostrar factorial(5)
```

## Salida esperada

```
120
```

## Errores frecuentes

- Retornar un tipo distinto del declarado
- Recursión muy profunda esperando optimización de cola

Siguiente capítulo: **Colecciones** (usa la navegación inferior).
