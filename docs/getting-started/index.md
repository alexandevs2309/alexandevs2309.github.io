---
sidebar_position: 1
title: 'Primeros pasos'
description: 'Ruta recomendada para instalar BASILISCO 0.8.1, ejecutar tu primer programa y dejar el editor listo'
---

# Primeros pasos

Esta sección es el punto de entrada recomendado para empezar a usar BASILISCO 0.8.1. La idea es que puedas pasar de “no tengo nada instalado” a “ejecuté y validé un archivo `.bsk`” con el menor número de dudas posibles.

## Ruta recomendada

Sigue este orden si es tu primera vez:

0. **[Playground](/playground)** (sin instalar nada): escribe y ejecuta tu primer `mostrar` en el navegador en 2 minutos. Esto es lo primero que deberías hacer.
1. **[Instalación](./installation.md)** (cuando quieras seguir en tu máquina; puedes saltarla al principio): instala los binarios `basilisco` y `bsk`, o compila desde fuente.
2. **[Primer programa](./first-program.md)**: crea un archivo `.bsk`, ejecútalo, analízalo y formátalo.
3. **[Configuración del editor](./editor-setup.md)**: conecta VS Code o cualquier editor con soporte LSP.

## Requisitos y realidades de 0.8.1

| Tema | Detalle |
|------|---------|
| Versión actual | BASILISCO 0.8.1 |
| Binarios | `basilisco` y `bsk` (alias equivalente) |
| Extensión canónica | `.bsk` |
| Extensión legada | `.nexo` (se acepta con advertencia) |
| Extensión no soportada | `.nx` (falla, código de salida 2) |
| Rust para binarios precompilados | No requerido |
| Rust para compilar desde fuente / `cargo install` | Rust 1.94+ |
| Verificación rápida | `basilisco --version` y `basilisco doctor` |

## Flujo mínimo (5 minutos)

```bash
# 1) Verifica la instalación
basilisco --version
bsk --version

# 2) Diagnostica el entorno
basilisco doctor

# 3) Crea y ejecuta tu primer programa
cat > hola.bsk << 'BSK'
funcion main() {
  mostrar "Hola, BASILISCO"
}
main()
BSK

basilisco run hola.bsk
```

Salida esperada:

```text
Hola, BASILISCO
```

## Qué hace `doctor` y por qué usarlo primero

`basilisco doctor` revisa dependencias/herramientas del entorno (por ejemplo, versión, `rustc`, `cc`, `node` y target wasm detectado). Es el primer comando útil cuando:

- acabas de instalar BASILISCO;
- algo falla al ejecutar o compilar;
- vas a reportar un problema y necesitas contexto del sistema.

```bash
basilisco doctor
```

Si `doctor` muestra una herramienta faltante, no siempre significa que BASILISCO no funcione: depende de lo que quieras hacer (por ejemplo, compilar desde fuente o usar flujos específicos).

## Conceptos básicos antes de seguir

- **`basilisco` y `bsk` son el mismo toolchain**. Puedes usar cualquiera en los ejemplos.
- **`run` ejecuta**; **`analizar`/`check` valida sin ejecutar**; **`formatear`/`fmt` aplica formato canónico**.
- **El motor por defecto es la VM (MIR)**. También puedes probar con `--motor=arbol` (Tree-Walk) para comparar comportamiento.
- **La configuración del proyecto vive en `basilisco.toml`** (cuando trabajas con un proyecto/paquete).

## Problemas comunes al inicio

| Síntoma | Causa probable | Qué hacer |
|---------|----------------|-----------|
| `command not found: basilisco` | El binario no está en `PATH` | Revisa [Instalación](./installation.md) y abre una terminal nueva |
| `basilisco run archivo.nx` falla | `.nx` no está soportada | Renombra a `.bsk` |
| Ves una advertencia al usar `.nexo` | Extensión legada | Renombra a `.bsk` para el flujo canónico |
| El editor no muestra diagnósticos | Extensión/binario/LSP no configurado | Revisa [Configuración del editor](./editor-setup.md) |
| Falla algo al compilar desde fuente | Falta Rust/cc u otra dependencia | Ejecuta `basilisco doctor` y revisa [Configuración](../configuration/) |

## Siguiente paso

Si todavía no instalaste el toolchain, continúa con [Instalación](./installation.md). Si ya tienes `basilisco --version` funcionando, ve directo a [Primer programa](./first-program.md).
