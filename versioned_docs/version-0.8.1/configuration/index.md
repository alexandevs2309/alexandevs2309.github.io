---
sidebar_position: 1
title: 'Configuración'
description: 'Dónde se configura BASILISCO: basilisco.toml, lockfile, entorno del sistema y ajustes del editor'
---

# Configuración

BASILISCO 0.8.1 mantiene la configuración bastante explícita: la mayor parte vive en el manifiesto del proyecto (`basilisco.toml`) y en el entorno del sistema. No hay una capa de "configuración global oculta" que debas descubrir para empezar.

## Superficies de configuración

| Superficie | Archivo / lugar | Para qué sirve | Cuándo la tocas |
|------------|------------------|----------------|-----------------|
| Manifiesto del proyecto | `basilisco.toml` | Nombre, versión, metadatos y configuración del paquete/proyecto | Al crear un proyecto o cambiar metadatos/dependencias |
| Lockfile | `basilisco.lock` | Fija el estado resuelto de dependencias | Se genera/actualiza al instalar/gestionar dependencias |
| Entorno del sistema | `PATH`, herramientas instaladas (`rustc`, `cc`, `node`, etc.) | Permite ejecutar el CLI y flujos de compilación/herramientas | Al instalar o al diagnosticar problemas |
| Editor (VS Code) | `settings.json` del editor | Indica qué binario usar (`basilisco.executable`) | Cuando el editor no encuentra `bsk` o usas una ruta personalizada |

## Mapa rápido

```text
mi-proyecto/
├── basilisco.toml      # manifiesto del proyecto
├── basilisco.lock      # lockfile (cuando aplica)
├── hola.bsk            # código fuente
└── paquetes/           # directorio creado por init (según plantilla)
```

## Configuración mínima típica

Un proyecto inicializado con el CLI incluye un manifiesto `basilisco.toml`. Un ejemplo mínimo (representativo) se ve así:

```toml
[paquete]
nombre = "mi_proyecto"
version = "0.1.0"
```

También puedes encontrar campos como `descripcion`, `licencia` o `repositorio` según el proyecto.

## Preferencia de motor (ejemplo conocido)

La documentación del proyecto muestra esta configuración para el motor preferido:

```toml
[motor]
preferido = "vm"
```

> **Nota:** el motor por defecto de ejecución es la VM (MIR). Si configuras o pruebas motores, valida el comportamiento con tu versión instalada (`basilisco --help` / ejecución real).

## Flujo recomendado al configurar un proyecto

```bash
# 1) Crear proyecto
basilisco inicializar mi-proyecto
cd mi-proyecto

# 2) Revisar manifiesto
cat basilisco.toml

# 3) Verificar entorno
basilisco doctor

# 4) Ejecutar y analizar
basilisco run hola.bsk
basilisco analizar hola.bsk
```

## Relación con el editor

La configuración del editor es independiente del manifiesto del proyecto. Aunque `basilisco.toml` sea correcto, VS Code puede fallar si no encuentra el binario.

Ajuste recomendado en VS Code:

```json
{
  "basilisco.executable": "bsk"
}
```

Si usas otro editor con LSP, el comando base suele ser:

```bash
basilisco lsp
```

## Limitaciones y notas importantes

- **Subconjunto TOML:** BASILISCO 0.8.1 usa parsers manuales de subconjunto TOML para el manifiesto (existen dos parsers de subconjunto). No asumas compatibilidad con todas las características avanzadas de TOML.
- **Compatibilidad de campos:** usa como referencia los ejemplos que realmente funcionan con tu versión y valida con `basilisco doctor` / comandos del CLI.
- **`.bsk` primero:** la configuración del proyecto no cambia la regla de extensiones; `.bsk` es la canónica.

## Dónde seguir

- [basilisco.toml](./basilisco-toml.md): estructura y ejemplos del manifiesto.
- [Entorno](./environment.md): dependencias del sistema y diagnóstico.
- [Configuración del editor](./editor.md): VS Code y LSP genérico.
