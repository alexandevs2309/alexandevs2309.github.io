---
sidebar_position: 12
title: 'Programación avanzada'
description: 'Modelar datos con structs/enums, escribir genéricos y usar `coincidir`.'
---

# Capítulo 12: Programación avanzada

> **Estado:** Experimental (0.8.x)

## Objetivo

Modelar datos con structs/enums, escribir genéricos y usar `coincidir`.

## Explicación

Structs, enums/ADTs, genéricos, traits y `coincidir` forman el área más experimental de 0.8.x: valida siempre con `analizar` y con el motor que vayas a usar en producción (VM).

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
tipo Forma = Circulo { radio: real } | Rectangulo { ancho: real, alto: real }
funcion area(f) {
  coincidir f {
    caso Circulo { radio } => 3.14159 * radio * radio
    caso Rectangulo { ancho, alto } => ancho * alto
  }
}
mostrar area(Circulo { radio: 1.0 })
```

## Salida esperada

```
3.14159
```

## Errores frecuentes

- Presentar estas funciones como estables en la documentación de tu proyecto
- Olvidar el caso comodín `_` en `coincidir` no exhaustivo

Siguiente capítulo: **Concurrencia** (usa la navegación inferior).
