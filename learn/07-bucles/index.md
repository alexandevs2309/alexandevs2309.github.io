---
sidebar_position: 7
title: 'Bucles'
description: 'Repetir trabajo con `mientras` y, experimentalmente, con `para cada` y rangos.'
---

# Capítulo 7: Bucles

> **Estado:** Estable (`mientras`) · Experimental (`para cada`, rangos, `romper`/`continuar`)

## Objetivo

Repetir trabajo con `mientras` y, experimentalmente, con `para cada` y rangos.

## Explicación

`mientras` es estable. `para cada elemento en coleccion` y los rangos `1..=10` son experimentales en 0.8.x. `romper`/`continuar` también son experimentales.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
sea i = 0
mientras i < 3 {
  mostrar i
  i = i + 1
}
```

## Salida esperada

```
0
1
2
```

## Errores frecuentes

- Olvidar incrementar el contador en `mientras` (bucle infinito)
- Dar por estable `para cada` en todos los motores

Siguiente capítulo: **Funciones** (usa la navegación inferior).
