---
sidebar_position: 1
title: 'CLI y herramientas'
description: 'Visión general del CLI de BASILISCO 0.8.1: binarios, comandos principales, flujo de trabajo y diagnóstico'
---

# CLI y herramientas

BASILISCO se usa principalmente desde su CLI. En 0.8.1 hay dos binarios equivalentes: `basilisco` y `bsk`. Ambos ejecutan el mismo toolchain y aceptan los mismos subcomandos.

## Binarios

| Binario | Rol | Ejemplo |
|---------|-----|---------|
| `basilisco` | Nombre completo | `basilisco run hola.bsk` |
| `bsk` | Alias corto | `bsk run hola.bsk` |

Verificación rápida:

```bash
basilisco --version
bsk --version
basilisco --help
```

## Qué puedes hacer con el CLI

### Ejecutar y validar código

- `run` / `ejecutar` / `r`: ejecuta un archivo `.bsk`
- `analizar` / `check`: valida sintaxis/tipos sin ejecutar
- `formatear` / `fmt`: formatea con estilo canónico

```bash
basilisco run hola.bsk
basilisco analizar hola.bsk
basilisco formatear hola.bsk
```

### Crear y gestionar proyectos

- `inicializar` / `init`: crea un proyecto base
- `nuevo` / `new`: crea un proyecto/paquete
- `instalar` / `add` / `remove` / `update`: gestionan dependencias
- `build`: construye el proyecto
- `probar` / `test`: ejecuta pruebas

```bash
basilisco inicializar mi-proyecto
cd mi-proyecto
basilisco run hola.bsk
```

### Diagnóstico y mantenimiento

- `doctor`: diagnóstico del entorno
- `self-update`: autoactualización (experimental, verificada)

```bash
basilisco doctor
basilisco self-update
```

### Herramientas para editores y desarrollo

- `lsp`: servidor LSP por stdio
- `dap` / `depurar`: adaptador DAP
- `repl`: REPL interactivo (experimental)

## Extensiones de archivo

| Extensión | Estado | Comportamiento |
|-----------|--------|----------------|
| `.bsk` | Canónica | Recomendada |
| `.nexo` | Legada | Aceptada con advertencia |
| `.nx` | No soportada | Rechazada (código de salida 2) |

## Códigos de salida

| Código | Significado |
|--------|-------------|
| `0` | OK |
| `1` | Error de ejecución/sintaxis/tipos |
| `2` | Uso o extensión/entrada inválida |
| `3` | Error de manifiesto/dependencias |
| `4` | Error interno (reservado) |

## Flujo de trabajo recomendado

```bash
# 1) Formatea
basilisco formatear src/main.bsk

# 2) Analiza
basilisco analizar src/main.bsk

# 3) Ejecuta
basilisco run src/main.bsk
```

Para comparar comportamiento de motores:

```bash
basilisco run --motor=vm src/main.bsk
basilisco run --motor=arbol src/main.bsk
```

## Páginas de esta sección

- [Comandos CLI](./commands.md): referencia de comandos, alias y ejemplos.
- [Configuración CLI](./configuration.md): manifiesto, lockfile y configuración del editor.
- [basilisco doctor](./doctor.md): diagnóstico del entorno.
- [self-update](./self-update.md): actualización verificada del binario.
