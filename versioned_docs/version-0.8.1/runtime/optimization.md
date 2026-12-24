---
sidebar_position: 6
title: 'Optimización'
description: 'Optimizador básico de la VM en BASILISCO 0.8.1: qué hace, cuándo actúa y qué garantías no promete'
---

# Optimización

> **Estado:** Estable (perfil v0.4) en su alcance conservador.

La VM de BASILISCO aplica **optimizaciones básicas** sobre MIR después de la verificación. El objetivo es mejorar la ejecución sin cambiar la semántica del programa.

## Qué optimiza (a alto nivel)

La documentación de 0.8.1 describe el optimizador como:

- **Básico** (no un optimizador agresivo de nivel industrial).
- **Conservador** (prioriza preservar semántica).
- Aplicado sobre **MIR**.
- Ejecutado **después de la verificación**.

No se publica una lista detallada de pases en esta documentación de usuario, por lo que no debes asumir transformaciones específicas.

## Cuándo ocurre

Dentro del flujo de ejecución normal:

1. Se construye MIR.
2. Se verifica (`gate_mir()`).
3. Se aplican optimizaciones básicas.
4. La VM ejecuta el MIR resultante.

Esto significa que la optimización es parte del camino normal de la VM, no un paso manual separado.

## Cómo inspeccionar/validar sin ejecutar

Puedes validar el programa (sintaxis/tipos y verificaciones del pipeline) sin ejecutarlo:

```bash
# terminal
basilisco analizar prog.bsk
```

`analizar`/`check` es útil para CI o para obtener feedback rápido antes de `run`.

## Ejemplo

```bsk
sea x = 10
sea y = 20
mostrar x + y   # 30
```

```bash
# terminal
basilisco analizar ejemplo.bsk
basilisco run ejemplo.bsk
```

## Limitaciones y garantías

- **Sin garantías de rendimiento publicadas:** no hay benchmarks oficiales en la documentación.
- **No prometas aceleraciones concretas:** cualquier mejora depende del programa y del entorno.
- **Optimizaciones conservadoras:** evita esperar reescrituras agresivas.
- **Corrección antes que velocidad:** la verificación ocurre antes de optimizar.

## Errores comunes

- **Asumir que "optimiza" significa "arregla código lento automáticamente":** primero revisa el algoritmo.
- **Confundir `analizar` con ejecutar:** `analizar` no corre el programa.
- **Atribuir diferencias a la optimización sin evidencia:** compara con Tree-Walk y reproduce con un caso mínimo.

## Notas prácticas

- Mide en tu entorno si el rendimiento importa; no reutilices cifras de otros proyectos.
- Para reportar problemas de rendimiento, incluye: comando, tamaño de entrada, tiempo observado y versión.
- Si sospechas una mala optimización (comportamiento incorrecto), crea un caso mínimo y compáralo entre `--motor=vm` y `--motor=arbol`.
