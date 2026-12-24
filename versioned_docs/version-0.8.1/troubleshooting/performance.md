---
sidebar_position: 3
title: 'Rendimiento'
description: 'Cómo medir rendimiento en BASILISCO 0.8.1 de forma honesta: metodología, comparación de motores y limitaciones'
---

# Rendimiento

Esta página explica cómo evaluar rendimiento en BASILISCO 0.8.1 sin asumir resultados que no están publicados. El objetivo es darte un método práctico para medir en tu máquina y comparar cambios con criterio.

## Estado importante (0.8.1)

- **No publicamos benchmarks oficiales** para esta documentación.
- La VM/MIR es la ruta por defecto y tiene un **optimizador básico**.
- Los backends/funcionalidades marcadas como experimentales **no garantizan paridad** de comportamiento ni de rendimiento.
- Los resultados dependen mucho del hardware, SO, versión exacta y carga del sistema.

## Qué medir (y qué no)

### Sí mide
- Tiempo de ejecución de un mismo programa con el mismo input.
- Diferencia entre motores (`vm` vs `arbol`) en tu entorno.
- Impacto de cambios en tu código (antes/después).
- Tiempo de análisis (`analizar`) en proyectos grandes.

### No conviene afirmar
- "BASILISCO es más rápido que X" sin benchmarks reproducibles.
- Resultados de una máquina como si fueran universales.
- Mejoras basadas en una sola ejecución.

## Metodología mínima recomendada

### 1) Fija la versión y el entorno

```bash
basilisco --version
basilisco doctor
```

Anota:
- versión exacta (ej. `BASILISCO 0.8.1`);
- SO y arquitectura;
- CPU/RAM (al menos de forma general);
- si el sistema estaba cargado.

### 2) Usa el mismo programa y el mismo input

Guarda un caso de prueba reproducible (`.bsk`) y no lo cambies durante la medición.

### 3) Calienta y repite

Ejecuta varias veces. La primera corrida puede ser más ruidosa por cachés del sistema o estado del proceso.

Ejemplo simple con `time` (Linux/macOS):

```bash
time basilisco run --motor=vm prog.bsk
time basilisco run --motor=vm prog.bsk
time basilisco run --motor=vm prog.bsk
```

Si tienes `hyperfine`, mejor (medición más cómoda):

```bash
hyperfine 'basilisco run --motor=vm prog.bsk'
```

> `hyperfine` no viene con BASILISCO; es una herramienta externa opcional.

## Comparar motores (VM vs Tree-Walk)

BASILISCO permite ejecutar con motor VM o con Tree-Walk (`arbol`). Compararlos es útil para diagnosticar regresiones o diferencias de comportamiento.

```bash
# VM/MIR (por defecto)
time basilisco run --motor=vm prog.bsk

# Tree-Walk (alternativo)
time basilisco run --motor=arbol prog.bsk
```

### Cómo interpretar la comparación

- Si **VM** y **arbol** difieren mucho, registra ambos resultados (no asumas que uno "debe" ser igual al otro).
- Si hay diferencia funcional (resultado distinto), prioriza corregir la corrección antes de optimizar.
- Usa `--motor=arbol` como referencia de contraste, no como promesa de rendimiento.

## Medir análisis (no solo ejecución)

En proyectos grandes, el tiempo de validación también importa:

```bash
time basilisco analizar prog.bsk
```

Esto separa costos de:
- análisis/validación;
- ejecución/runtime.

## Checklist para una medición útil

- [ ] Misma versión de BASILISCO
- [ ] Mismo archivo `.bsk` y mismos datos de entrada
- [ ] Mismo motor (`--motor=vm` o `--motor=arbol`)
- [ ] Varias ejecuciones (no solo una)
- [ ] Máquina en condiciones similares
- [ ] Resultados anotados con fecha y comando exacto

## Plantilla de registro (recomendado)

```text
Fecha:
Versión: BASILISCO 0.8.1
SO/Arch:
CPU/RAM:
Comando:
Motor: vm / arbol
Tiempo (corrida 1):
Tiempo (corrida 2):
Tiempo (corrida 3):
Notas:
```

## Señales de alerta (cuando no es "rendimiento" puro)

| Señal | Qué revisar |
|-------|-------------|
| Resultado diferente entre motores | Corrección funcional primero (`analizar`, caso mínimo reproducible) |
| Tiempo sube solo a veces | Carga del sistema, I/O, procesos en segundo plano |
| Lentitud al iniciar comandos | Entorno/PATH/antivirus (según plataforma) o costo real de arranque; medir varias veces |
| Falla antes de ejecutar | Puede ser error de sintaxis/manifiesto (no rendimiento) |

## Resumen

Para 0.8.1, la postura correcta es: **medir localmente, repetir, comparar motores y documentar el contexto**. Sin benchmarks publicados, la evidencia válida es la que puedes reproducir en tu entorno.
