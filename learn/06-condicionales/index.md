---
sidebar_position: 6
title: 'Condicionales'
description: 'Decidir con `si`/`sino si`/`sino` y usar condicionales como expresión.'
---

# Capítulo 6: Condicionales

> **Estado:** Estable (perfil v0.4)

## Objetivo

Decidir con `si`/`sino si`/`sino` y usar condicionales como expresión.

## Explicación

`si condicion { ... } sino si ... { ... } sino { ... }`. Sin llaves no hay rama implícita: usa siempre bloques. Una función puede retornar el resultado de un `si` como última expresión.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
sea nota = 85
si nota >= 90 {
  mostrar "Sobresaliente"
} sino si nota >= 70 {
  mostrar "Aprobado"
} sino {
  mostrar "Suspenso"
}
```

## Salida esperada

```
Aprobado
```

## Errores frecuentes

- Condición sin bloques
- Confundir `=` (asignación) con `==` (comparación)

Siguiente capítulo: **Bucles** (usa la navegación inferior).
