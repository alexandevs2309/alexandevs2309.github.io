---
sidebar_position: 3
title: 'Primer programa'
description: 'Escribir, analizar y ejecutar tu primer `.bsk`, y formatearlo.'
---

# Capítulo 3: Primer programa

> **Estado:** Estable (perfil v0.4)

## Objetivo

Escribir, analizar y ejecutar tu primer `.bsk`, y formatearlo.

## Explicación

Un programa es una secuencia de sentencias. `funcion` define funciones, `retornar` devuelve valores y `mostrar` imprime. Ejecuta con `basilisco run`, valida sin ejecutar con `basilisco analizar` y formatea con `basilisco formatear`.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
funcion saludar(nombre) {
  retornar "Hola, " + nombre
}
mostrar saludar("mundo")
```

## Salida esperada

```
Hola, mundo
```

## Errores frecuentes

- Nombrar el archivo `.nx` (rechazado, código 2) o sin extensión
- Olvidar ejecutar: `analizar` verifica pero no ejecuta

Siguiente capítulo: **Sintaxis básica** (usa la navegación inferior).
