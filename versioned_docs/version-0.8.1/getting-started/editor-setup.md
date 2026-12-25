---
sidebar_position: 3
title: 'Configuración del editor'
description: 'Configura VS Code u otro editor con LSP para trabajar con BASILISCO: instalación, ajustes, diagnósticos y solución de problemas'
---

# Configuración del editor

Un editor bien configurado te da feedback inmediato mientras escribes: errores, formato y navegación básica. En BASILISCO 0.8.1, la opción recomendada es VS Code con la extensión oficial; también puedes conectar cualquier editor con soporte LSP.

## Opción recomendada: VS Code

### 1. Instala la extensión oficial

Busca en el Marketplace la extensión **BASILISCO** (o abre el enlace directo):

- **Marketplace:** [alexandevs.basilisco](https://marketplace.visualstudio.com/items?itemName=alexandevs.basilisco)

- **ID**: `alexandevs.basilisco`
- **Publicador**: `alexandevs`
- **Versión publicada en Marketplace**: `0.4.0` (verificado vía API de Marketplace, 2026-12-24)
- **Versión en el repositorio**: `0.4.0` (`editors/vscode-basilisco/`)

La extensión **sí está publicada** en Marketplace: la versión vigente es **0.4.0** (la misma que trae el repositorio en `editors/vscode-basilisco/`); si instalas desde Marketplace, obtendrás la 0.4.0.

### 2. Asegura que el binario esté disponible

La extensión usa el binario de BASILISCO para funciones como análisis/formato/LSP/DAP. Verifica primero en una terminal:

```bash
basilisco --version
# BASILISCO 0.8.1

bsk --version
# BASILISCO 0.8.1
```

Si el comando no existe, vuelve a [Instalación](./installation.md).

### 3. Ajusta la configuración (si hace falta)

Configuración mínima en VS Code (`settings.json`):

```json
{
  "basilisco.executable": "bsk"
}
```

Si el binario no está en `PATH`, usa una ruta absoluta:

```json
{
  "basilisco.executable": "/ruta/completa/a/bsk"
}
```

| Ajuste | Valor por defecto | Descripción |
|--------|-------------------|-------------|
| `basilisco.executable` | `bsk` | Binario usado por la extensión para LSP/DAP/formateo |
| `basilisco.path` | *(deprecado)* | Alias antiguo de `executable`; evita usarlo en configuraciones nuevas |

> **Nota:** si tienes ambos ajustes definidos, prioriza migrar a `basilisco.executable` y elimina `basilisco.path`.

## Capacidades de la extensión (VS Code)

| Función | Proveedor | Estado |
|---------|-----------|--------|
| Resaltado de sintaxis | TextMate | Disponible |
| Diagnósticos | LSP | Disponible (LSP experimental) |
| Autocompletado | LSP | Disponible (LSP experimental) |
| Hover (información) | LSP | Disponible (LSP experimental) |
| Ir a definición | LSP | Disponible (LSP experimental) |
| Referencias | LSP | Disponible (LSP experimental) |
| Símbolos de documento/workspace | LSP | Disponible (LSP experimental) |
| Formateo | LSP / CLI | Disponible |
| Depuración | DAP | Disponible (DAP experimental) |
| Snippets | Local | Disponible |
| Plegado | Local | Disponible |
| CodeLens "Ejecutar" | Local | Disponible |

> **Realidad 0.8.1:** LSP y DAP se consideran **experimentales**. Pueden funcionar bien para flujos diarios, pero no se debe asumir paridad/estabilidad completa en todos los casos.

## Comandos de la extensión

La extensión expone estos comandos en la paleta de comandos:

| Comando | Título en VS Code | Qué hace |
|---------|--------------------|----------|
| `basilisco.runFile` | BASILISCO: Ejecutar archivo | Ejecuta el archivo actual |
| `basilisco.checkFile` | BASILISCO: Analizar archivo actual | Analiza tipos/sintaxis sin ejecutar |
| `basilisco.analyzeFile` | BASILISCO: Analizar archivo | Analiza el archivo |
| `basilisco.formatFile` | BASILISCO: Formatear archivo | Formatea usando el toolchain |
| `basilisco.testProject` | BASILISCO: Probar proyecto | Ejecuta pruebas del proyecto |
| `basilisco.initProject` | BASILISCO: Inicializar proyecto | Inicializa un proyecto BASILISCO |
| `basilisco.listPackages` | BASILISCO: Ver paquetes | Muestra paquetes/dependencias |
| `basilisco.checkInstallation` | BASILISCO: Verificar instalación | Verifica que BASILISCO esté instalado |
| `basilisco.restartDiagnostics` | BASILISCO: Reanalizar documento | Reanaliza el documento actual |
| `basilisco.showOutput` | BASILISCO: Mostrar salida | Abre el panel de salida de BASILISCO |

También puedes ejecutar las mismas acciones desde terminal (útil para depurar problemas del editor):

```bash
basilisco run archivo.bsk
basilisco analizar archivo.bsk
basilisco formatear archivo.bsk
```

## Requisitos (VS Code)

- VS Code `^1.85.0` (según README) / `^1.60.0` (según `package.json`)
- Binario `basilisco` o `bsk` en `PATH`, o configurado en `basilisco.executable`
- Un archivo con extensión `.bsk` para validar el flujo completo

## Otros editores (LSP genérico)

Cualquier editor con cliente LSP puede iniciar el servidor de BASILISCO por stdio con:

```bash
basilisco lsp
```

Ejemplo de configuración genérica (ajusta la estructura al formato de tu editor):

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

### Recomendaciones para LSP genérico

- Usa rutas absolutas al binario si tu editor no hereda el `PATH` de la terminal.
- Configura la raíz del proyecto donde esté `basilisco.toml` (si existe).
- Si el LSP no responde, prueba primero el comando manualmente en terminal para descartar problemas de instalación.

## Depuración (DAP)

Para depuración, BASILISCO expone un adaptador DAP. La configuración típica usa el tipo `bas-dap`:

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

> **Nota:** el DAP es experimental en 0.8.1. Si algo no funciona en el editor, valida primero el comportamiento por CLI (`run`/`analizar`) para separar un problema del lenguaje de un problema de integración.

## Verificación rápida (checklist)

1. `basilisco --version` devuelve `BASILISCO 0.8.1`.
2. `basilisco doctor` se ejecuta sin errores graves.
3. Abrir un `.bsk` muestra resaltado de sintaxis.
4. El comando "BASILISCO: Analizar archivo actual" devuelve diagnósticos/resultado.
5. El comando "BASILISCO: Formatear archivo" modifica el formato (o no cambia nada si ya está canónico).

## Solución de problemas del editor

| Síntoma | Causa probable | Solución |
|---------|----------------|----------|
| La extensión no encuentra `bsk` | `PATH` distinto al de la terminal o binario no instalado | Configura `basilisco.executable` con ruta absoluta |
| No hay diagnósticos | LSP no arrancó o archivo no reconocido | Comprueba que el archivo sea `.bsk` y ejecuta `basilisco lsp` manualmente |
| Formateo no funciona | Binario incorrecto o error en el archivo | Prueba `basilisco formatear archivo.bsk` en terminal |
| La depuración no inicia | DAP experimental o configuración inválida | Revisa el tipo `bas-dap`, la ruta `program` y prueba `basilisco dap` |
| Ves advertencias al abrir `.nexo` | Extensión legada | Renombra a `.bsk` |

## Siguiente paso

- Si aún no probaste el CLI: [Primer programa](./first-program.md)
- Para configurar el proyecto: [Configuración](../configuration/)
- Si algo falla: [Solución de problemas](../troubleshooting/)
