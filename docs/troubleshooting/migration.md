---
sidebar_position: 4
title: 'Migración desde .nexo'
description: 'Cómo migrar proyectos y archivos de la extensión legada .nexo a .bsk, y qué significa el cambio de nombre histórico'
---

# Migración desde .nexo

BASILISCO usa `.bsk` como extensión canónica. Si vienes de versiones o ejemplos antiguos, es posible que encuentres archivos `.nexo` o referencias al nombre histórico "Nexo". Esta guía explica qué sigue funcionando, qué no, y cómo migrar sin sorpresas.

## Resumen rápido

| Caso | Estado en 0.8.1 | Qué hacer |
|------|------------------|-----------|
| `archivo.bsk` | ✅ Canónico | Usar siempre |
| `archivo.nexo` | ⚠️ Legado (aceptado con advertencia) | Renombrar a `.bsk` |
| `archivo.nx` | ❌ No soportado | Renombrar a `.bsk` (código de salida 2 si se intenta usar) |
| Crate `basilisco` | ✅ Correcto | Usar `cargo install basilisco` |
| Crate `nexo` | ❌ No es el nombre del crate | No usar para instalar el toolchain de BASILISCO |

## Contexto: "Nexo" es el nombre histórico

El proyecto se llamó históricamente "Nexo" (y el repositorio conserva esa URL/nombre en GitHub). El nombre actual del lenguaje/toolchain es **BASILISCO**.

Esto significa que puedes ver coexistir:
- nombre actual: BASILISCO
- binario actual: `basilisco` (alias `bsk`)
- extensión canónica actual: `.bsk`
- referencias históricas: "Nexo" / `.nexo`

## Qué pasa si usas `.nexo` hoy

BASILISCO 0.8.1 todavía acepta archivos `.nexo`, pero lo hace en modo de compatibilidad legada y emite una advertencia en stderr.

Ejemplo:

```bash
basilisco run programa.nexo
# El programa puede ejecutarse, pero verás una advertencia por usar extensión legada.
```

### Recomendación
Migra a `.bsk` para:
- evitar advertencias;
- usar la convención canónica del proyecto;
- reducir confusiones en editores, scripts y documentación.

## Qué pasa si usas `.nx`

`.nx` no está soportada. Al intentar ejecutarla/analizarla, el CLI falla con error de uso/extensión inválida (**código de salida 2**).

```bash
basilisco run programa.nx
# Falla (código de salida 2)
```

Solución: renombrar a `.bsk`.

## Migración paso a paso (archivo suelto)

### 1) Renombra el archivo

```bash
mv programa.nexo programa.bsk
```

### 2) Verifica el análisis

```bash
basilisco analizar programa.bsk
```

### 3) Ejecuta

```bash
basilisco run programa.bsk
```

## Migración paso a paso (proyecto)

### 1) Renombra archivos fuente

En Linux/macOS, puedes buscar archivos `.nexo`:

```bash
find . -name "*.nexo"
```

Renombra uno por uno (recomendado) para revisar cambios:

```bash
mv src/main.nexo src/main.bsk
```

### 2) Actualiza scripts y comandos

Revisa scripts de shell, Makefiles, tareas de CI y documentación interna:

- `basilisco run archivo.nexo` -> `basilisco run archivo.bsk`
- referencias a `*.nexo` -> `*.bsk`

### 3) Actualiza configuración del editor

Si tu editor estaba asociado manualmente a `.nexo`, agrega/usa `.bsk` como extensión principal.

En VS Code, la extensión oficial de BASILISCO ya está orientada al lenguaje BASILISCO; aun así conviene abrir archivos `.bsk` para el flujo canónico.

### 4) Ejecuta una validación rápida

```bash
basilisco doctor
basilisco analizar archivo_principal.bsk
basilisco run archivo_principal.bsk
```

## Migración de nombres/identificadores (ecosistema)

Al actualizar documentación o scripts antiguos, revisa estos puntos:

- **Binario correcto**: `basilisco` (o `bsk`)
- **Crate correcto**: `basilisco`
- **Manifiesto**: `basilisco.toml`
- **Lockfile**: `basilisco.lock`

Si encuentras instrucciones antiguas con "nexo" como nombre de binario/crate, confirma contra la documentación de 0.8.1 antes de usarlas.

## Problemas comunes durante la migración

| Problema | Causa | Solución |
|----------|-------|----------|
| El programa corre pero muestra advertencia | Sigues usando `.nexo` | Renombra a `.bsk` |
| Falla con código 2 | Usaste `.nx` o una extensión inválida | Renombra a `.bsk` |
| El editor no reconoce el archivo | Asociación de extensión antigua | Abre el archivo como `.bsk` y revisa la extensión de VS Code |
| Scripts CI fallan tras renombrar | Rutas hardcodeadas a `.nexo` | Actualiza scripts y patrones glob (`*.bsk`) |

## Checklist de migración

- [ ] Todos los archivos fuente usan `.bsk`
- [ ] No quedan referencias a `.nx`
- [ ] Scripts/CI usan comandos con `.bsk`
- [ ] `basilisco analizar` pasa en los archivos principales
- [ ] `basilisco run` funciona en el entrypoint del proyecto
