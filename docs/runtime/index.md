---
sidebar_position: 1
title: 'Ejecución'
description: 'Cómo ejecuta BASILISCO 0.8.2: pipeline real, VM por defecto, Tree-Walk de respaldo y backends experimentales nativo/WASM'
---

# Ejecución

> **Estado:** Estable (VM/Tree-Walk) · Experimental (nativo/WASM)

Esta sección explica cómo se ejecuta un programa BASILISCO en 0.8.2, qué motores existen y qué garantías ofrece cada uno.

- [Matriz de soporte por backend](./support-matrix.md)

## Resumen rápido

- La ejecución normal usa la **VM (MIR)**.
- `--motor=arbol` selecciona el **Tree-Walk Interpreter** como respaldo.
- Los backends **nativo** y **WASM** son experimentales, con cobertura limitada.
- **FFI es rechazado** en nativo/WASM (BAS-7124).

## Pipeline de ejecución

El flujo documentado del toolchain es:

```text
Código fuente (.bsk)
  → Lexer
  → Parser
  → Semántico
  → HIR
  → MIR
  → VM
```

Puntos clave:

- **HIR/MIR** tienen gates de verificación (`gate_hir()` / `gate_mir()`).
- La VM ejecuta MIR con **límites de paso/profundidad**.
- La VM aplica un **optimizador básico** (conservador) después de la verificación.

## Modos de ejecución

### VM (por defecto)

```bash
# terminal
basilisco run prog.bsk
basilisco run --motor=vm prog.bsk
```

Es el motor preferido (`MOTOR_PREFERIDO = "vm"`).

### Tree-Walk (respaldo)

```bash
# terminal
basilisco run --motor=arbol prog.bsk
```

Evalúa el AST directamente. Útil para depurar diferencias de comportamiento.

### Nativo (experimental)

```bash
# terminal
basilisco build prog.bsk
```

Genera un binario nativo con cobertura limitada.

### WASM (experimental)

```bash
# terminal
basilisco doctor
```

El toolchain reporta el estado del target WASM (`wasm32-unknown-unknown`). El backend WASM es experimental y no implica ejecución en navegador.

## Tabla de estado

| Componente | Estado | Uso recomendado |
|------------|--------|-----------------|
| VM (MIR) | Estable (perfil v0.4) | Ejecución normal |
| Tree-Walk | Estable (perfil v0.4) | Respaldo / depuración de paridad |
| Nativo | Experimental | Pruebas controladas |
| WASM | Experimental | Pruebas controladas |
| Optimizador MIR | Básico/estable en alcance conservador | Transparente para el usuario |

## Limitaciones

- La estabilidad documentada se centra en el **perfil v0.4**.
- Nativo/WASM tienen **paridad parcial** con VM/Tree-Walk.
- FFI no está disponible en nativo/WASM (BAS-7124).
- No se publican benchmarks oficiales de rendimiento.

## Errores comunes

- **Esperar paridad total en backends experimentales:** nativo/WASM pueden rechazar características soportadas por VM/Tree-Walk.
- **Usar FFI en nativo/WASM:** será rechazado (BAS-7124).
- **Depurar solo en un motor:** si ves un comportamiento extraño, compara VM vs Tree-Walk.

## Notas prácticas

- Usa `basilisco analizar` para validar antes de ejecutar.
- Usa `basilisco doctor` para diagnosticar el entorno (rustc, cc, node, target wasm).
- Cuando reportes un bug de ejecución, indica motor, comando exacto y versión.
