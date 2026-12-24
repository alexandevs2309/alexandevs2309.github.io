---
sidebar_position: 2
title: 'VM (MIR)'
description: 'VM basada en MIR: motor por defecto de BASILISCO 0.8.1, verificación, límites de ejecución y uso práctico'
---

# VM (MIR)

> **Estado:** Estable (perfil v0.4)

La VM de BASILISCO ejecuta código **MIR** (Mid-level IR) con un grafo de flujo de control (CFG) verificado. Es el **motor por defecto** en 0.8.1.

## Qué es y por qué es el motor por defecto

La VM recibe MIR generado por el pipeline del compilador y lo ejecuta tras pasar verificaciones. Este camino es el recomendado para la ejecución normal porque es el motor principal del proyecto.

- Motor por defecto: `MOTOR_PREFERIDO = "vm"`.
- Selección explícita: `--motor=vm`.

## Cómo usarla

```bash
# terminal
basilisco run prog.bsk
basilisco run --motor=vm prog.bsk
```

Si omites `--motor`, se usa la VM.

## Qué hace antes de ejecutar

En el flujo documentado:

1. El compilador construye HIR y MIR.
2. Se ejecutan gates de verificación (`gate_hir()` / `gate_mir()`).
3. La VM aplica optimizaciones básicas conservadoras (ver sección de optimización).
4. Se ejecuta el programa con controles de seguridad de runtime.

## Límites de ejecución

La VM aplica límites de **pasos** y **profundidad**. Estos límites existen para evitar ejecuciones descontroladas (por ejemplo, bucles infinitos o recursión excesiva).

> **Nota:** la documentación pública consultada confirma la existencia de estos límites, pero no especifica aquí sus valores numéricos exactos. Si tu programa los alcanza, reduce la complejidad o valida la lógica; evita asumir un umbral concreto.

## Ejemplo

```bsk
sea i = 0
sea total = 0
mientras i < 5 {
  total = total + i
  i = i + 1
}
mostrar total   # 10
```

```bash
# terminal
basilisco run --motor=vm ejemplo.bsk
```

## Cuándo elegir VM

- Ejecución normal de programas.
- Validación del comportamiento esperado de 0.8.1.
- Comparación base frente a Tree-Walk.

## Limitaciones

- La garantía fuerte se centra en el **perfil v0.4**.
- Algunas características experimentales del lenguaje/stdlib pueden tener comportamiento evolutivo.
- No se publican cifras oficiales de rendimiento para prometer mejoras concretas.

## Errores comunes

- **Bucle infinito / demasiados pasos:** el programa puede detenerse por el límite de pasos.
- **Recursión profunda:** puede alcanzar el límite de profundidad.
- **Esperar que la VM acepte características rechazadas por backend:** la VM es el motor de ejecución; nativo/WASM son backends aparte con cobertura limitada.

## Notas prácticas

- Usa `basilisco analizar prog.bsk` para detectar errores antes de ejecutar.
- Si sospechas una regresión del motor, compara con `basilisco run --motor=arbol prog.bsk`.
- Para diagnóstico del entorno, usa `basilisco doctor`.
