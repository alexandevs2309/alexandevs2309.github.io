---
sidebar_position: 4
title: 'Configuración del editor'
description: 'Referencia de configuración del editor para BASILISCO: ajustes de VS Code, LSP genérico y DAP'
---

# Configuración del editor

Esta página es la referencia de configuración del editor para BASILISCO 0.8.1. Si buscas una guía paso a paso para empezar, mira también [Configuración del editor (Primeros pasos)](../getting-started/editor-setup.md).

## VS Code (extensión oficial)

### Identidad de la extensión

- **Nombre**: BASILISCO
- **ID**: `alexandevs.basilisco`
- **Publicador**: `alexandevs`
- **Versión publicada en Marketplace**: `0.3.2`
- **Versión local en repo (no publicada)**: `0.4.0`

### Ajustes disponibles

| Ajuste | Tipo | Default | Estado | Descripción |
|--------|------|---------|--------|-------------|
| `basilisco.executable` | string | `bsk` | Activo | Binario que usa la extensión para LSP, DAP y formateo |
| `basilisco.path` | string | - | **Deprecado** | Alias antiguo de `executable` |

Ejemplo (`.vscode/settings.json` o Settings UI):

```json
{
  "basilisco.executable": "bsk"
}
```

Ejemplo con ruta absoluta (útil cuando VS Code no hereda tu `PATH`):

```json
{
  "basilisco.executable": "/usr/local/bin/bsk"
}
```

En Windows:

```json
{
  "basilisco.executable": "C:\\\\Users\\\\tu_usuario\\\\.basilisco\\\\bin\\\\bsk.exe"
}
```

### Comandos de la extensión

| Comando | Título | Uso |
|---------|--------|-----|
| `basilisco.runFile` | BASILISCO: Ejecutar archivo | Ejecuta el archivo activo |
| `basilisco.checkFile` | BASILISCO: Analizar archivo actual | Análisis sin ejecución |
| `basilisco.formatFile` | BASILISCO: Formatear archivo | Formatea el archivo activo |

### Requisitos

- VS Code `^1.85.0` (README) / `^1.60.0` (`package.json`)
- `basilisco` o `bsk` instalado y accesible
- Extensión `.bsk` para el flujo canónico

## LSP genérico (otros editores)

BASILISCO incluye un servidor LSP que se ejecuta por stdio:

```bash
basilisco lsp
```

### Plantilla de configuración

```json
{
  "languageServers": {
    "basilisco": {
      "command": "basilisco",
      "args": ["lsp"],
      "filetypes": ["basilisco"],
      "rootPatterns": ["basilisco.toml", ".git"]
    }
  }
}
```

Adapta los nombres de campos al formato real de tu editor/cliente LSP.

### Notas prácticas

- **Ruta del binario:** si el editor se ejecuta en un entorno con `PATH` distinto, usa ruta absoluta a `basilisco`.
- **Raíz del proyecto:** configura `rootPatterns` para que el servidor tome el contexto correcto (especialmente si hay `basilisco.toml`).
- **Prueba manual:** si el editor no conecta, ejecuta `basilisco lsp` en terminal para verificar que el binario arranca.

## DAP (depuración)

BASILISCO expone un adaptador de depuración (DAP). En la configuración del editor se usa el tipo `bas-dap`.

Ejemplo de configuración:

```json
{
  "configurations": [
    {
      "type": "bas-dap",
      "request": "launch",
      "name": "Depurar BASILISCO",
      "program": "${file}",
      "cwd": "${workspaceFolder}"
    }
  ]
}
```

### Campos del ejemplo

| Campo | Significado |
|-------|-------------|
| `type` | Tipo de adaptador (`bas-dap`) |
| `request` | Modo de inicio (`launch`) |
| `name` | Nombre visible en el editor |
| `program` | Archivo a depurar (normalmente el archivo actual) |
| `cwd` | Directorio de trabajo |

> **Estado 0.8.1:** LSP y DAP son experimentales. Si la depuración falla, confirma primero que `basilisco run` y `basilisco analizar` funcionan en terminal.

## Comprobaciones de diagnóstico

```bash
# Verificar binario
basilisco --version

# Verificar entorno
basilisco doctor

# Probar LSP manualmente (stdio)
basilisco lsp
```

Si `basilisco lsp` inicia y queda esperando entrada (comportamiento normal en stdio), el binario y el subcomando están disponibles.

## Problemas frecuentes

| Problema | Causa probable | Solución |
|----------|----------------|----------|
| "Cannot find bsk" / no arranca LSP | Binario no encontrado | Define `basilisco.executable` con ruta absoluta |
| Formatea en terminal pero no en VS Code | La extensión usa otro binario | Revisa `basilisco.executable` y reinicia VS Code |
| No hay autocompletado/diagnósticos | LSP no conectado o archivo no reconocido | Abre un `.bsk`, revisa salida de la extensión, prueba `basilisco lsp` |
| DAP no inicia | Configuración o soporte experimental | Verifica `type: bas-dap` y `program`; prueba por CLI |
| Conflicto por `basilisco.path` | Ajuste deprecado | Migra a `basilisco.executable` |
