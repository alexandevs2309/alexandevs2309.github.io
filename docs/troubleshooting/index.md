---
sidebar_position: 1
title: 'Solución de problemas'
description: 'Guía de diagnóstico para BASILISCO 0.8.2: flujo de triage, códigos de salida y qué revisar primero'
---

# Solución de problemas

Cuando algo falla en BASILISCO, la forma más rápida de resolverlo es seguir un orden de diagnóstico fijo: entorno → extensión/entrada → análisis → ejecución → motor. Esta sección te da ese flujo y enlaces a problemas concretos.

- [Diagnósticos y códigos de error](./diagnostics.md)

## Flujo de diagnóstico recomendado

### 1) Confirmar que el binario y el entorno están bien

```bash
basilisco --version
bsk --version
basilisco doctor
```

Qué buscas:
- versión `BASILISCO 0.8.2`;
- herramientas detectadas (`rustc`, `cc`, `node`, target wasm) según tu caso.

### 2) Confirmar que el archivo y la extensión son válidos

- Usa `.bsk` (canónica).
- `.nexo` funciona pero es legada (emite advertencia).
- `.nx` no está soportada y falla con código de salida `2`.

### 3) Separar error de análisis vs error de ejecución

```bash
# Valida sintaxis/tipos sin ejecutar
basilisco analizar archivo.bsk

# Ejecuta
basilisco run archivo.bsk
```

Esto te dice si el problema está en el código (análisis/ejecución) o en el entorno.

### 4) Aislar el motor (si sospechas del runtime)

```bash
basilisco run --motor=vm archivo.bsk
basilisco run --motor=arbol archivo.bsk
```

La VM/MIR es la ruta por defecto; Tree-Walk es un motor alternativo útil para comparar comportamiento.

## Códigos de salida (referencia)

| Código | Significado | Ejemplo típico |
|--------|-------------|----------------|
| `0` | OK | El análisis/ejecución terminó correctamente |
| `1` | Error de ejecución/sintaxis/tipos | Error al ejecutar o validar el programa |
| `2` | Uso/entrada inválida | Extensión no soportada (p. ej. `.nx`) o argumentos incorrectos |
| `3` | Manifiesto/dependencias | Problema con `basilisco.toml`, lockfile o paquetes |
| `4` | Interno (reservado) | Error interno del toolchain |

## Triage rápido por síntoma

| Síntoma | Primer comando | Página recomendada |
|---------|----------------|-------------------|
| `command not found` | `which basilisco` / `Get-Command basilisco` | [Errores frecuentes](./common-errors.md) |
| Falla al abrir/ejecutar archivo | `basilisco run archivo.bsk` | [Errores frecuentes](./common-errors.md) |
| Error por extensión `.nexo`/`.nx` | `ls` / renombrar archivo | [Migración desde .nexo](./migration.md) |
| Problemas con `basilisco.toml` o dependencias | `cat basilisco.toml` + `basilisco instalar` | [Errores frecuentes](./common-errors.md) |
| Rendimiento inesperado | `time basilisco run --motor=vm ...` | [Rendimiento](./performance.md) |
| El editor no detecta BASILISCO | `basilisco doctor` + revisar settings | [Configuración del editor](../configuration/editor.md) |

## Qué información recopilar antes de pedir ayuda

Si vas a abrir un issue o pedir soporte, incluye:

```bash
basilisco --version
basilisco doctor
```

Y además:

- sistema operativo y arquitectura;
- comando exacto que ejecutaste;
- salida completa del error;
- archivo mínimo reproducible (`.bsk`) si es posible;
- si probaste con `--motor=arbol` y qué resultado obtuviste.

## Siguientes páginas

- [Errores frecuentes](./common-errors.md)
- [Migración desde .nexo](./migration.md)
- [Rendimiento](./performance.md)
