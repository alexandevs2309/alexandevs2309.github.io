---
sidebar_position: 3
title: 'Entorno'
description: 'Requisitos del sistema para BASILISCO 0.8.1: PATH, Rust, compilador C, Node, target wasm y diagnóstico con doctor'
---

# Entorno

Esta página describe qué necesita tu sistema para ejecutar BASILISCO 0.8.1 según el método de instalación y el tipo de trabajo que hagas (solo ejecutar scripts, compilar desde fuente, usar herramientas relacionadas con wasm, etc.).

## Resumen rápido

| Escenario | Qué necesitas |
|-----------|---------------|
| Usar binario precompilado (`.deb`, `.tar.gz`, `.msi`, script) | El binario `basilisco`/`bsk` en `PATH` (Rust no requerido) |
| Instalar con `cargo install basilisco` | Rust 1.94+ y toolchain de Cargo |
| Compilar desde fuente (`git clone` + `cargo build`) | Rust 1.94+ y, para ciertos flujos, compilador C (`cc`) |
| Diagnosticar problemas de entorno | `basilisco doctor` |

## Binarios y PATH

BASILISCO se distribuye con dos binarios equivalentes:

- `basilisco`
- `bsk` (alias)

Para comprobar que el sistema los encuentra:

```bash
basilisco --version
bsk --version
which basilisco    # Linux/macOS
which bsk          # Linux/macOS
```

En Windows (PowerShell):

```powershell
basilisco --version
bsk --version
Get-Command basilisco
Get-Command bsk
```

Si instalaste manualmente desde un `.tar.gz`, asegúrate de mover los binarios a un directorio incluido en `PATH` (por ejemplo `/usr/local/bin`) o de agregar su carpeta al `PATH`.

## Rust (solo cuando compilas/instalas por Cargo)

Los binarios precompilados **no** requieren Rust.

Necesitas **Rust 1.94+** si vas a:

- instalar con `cargo install basilisco`;
- compilar desde el repositorio fuente.

Comprobación:

```bash
rustc --version
cargo --version
```

Si tu Rust está desactualizado:

```bash
rustup update stable
```

## Compilador C (`cc`)

`basilisco doctor` reporta si detecta un compilador C (`cc`). Esto es relevante para flujos que dependen de FFI/enlace o compilación nativa.

Comprobación manual (Linux/macOS):

```bash
cc --version
```

Ejemplos de instalación:

```bash
# Debian/Ubuntu
sudo apt-get update
sudo apt-get install build-essential

# Fedora
sudo dnf groupinstall "Development Tools"

# macOS (Command Line Tools)
xcode-select --install
```

## Node.js

`basilisco doctor` también reporta `node`. Tener Node instalado puede ser útil en entornos de tooling; no todos los flujos básicos de ejecución de `.bsk` lo requieren.

Comprobación:

```bash
node --version
```

## Target WASM (cuando aplica)

`doctor` informa si detecta un target wasm. Esto solo importa si vas a trabajar con flujos relacionados con WebAssembly.

Comprobación típica con Rust:

```bash
rustup target list --installed
```

Si necesitas el target wasm más común en toolchains Rust:

```bash
rustup target add wasm32-unknown-unknown
```

> Instala solo los targets que realmente necesites para tu flujo.

## Diagnóstico con `basilisco doctor`

`doctor` es la herramienta principal para revisar el entorno:

```bash
basilisco doctor
```

Qué revisa (según la salida del toolchain 0.8.1):

- versión de BASILISCO;
- presencia/versión de `rustc`;
- presencia de compilador C (`cc`);
- presencia de `node`;
- target wasm detectado.

### Cómo interpretar el resultado

- **Todo presente**: tu entorno está listo para la mayoría de flujos.
- **Falta `rustc`**: no podrás compilar desde fuente ni usar `cargo install` hasta instalar Rust (pero los binarios precompilados pueden funcionar igual).
- **Falta `cc`**: puede afectar compilaciones/enlaces que dependan de toolchain nativa.
- **Falta `node` o wasm target**: solo es problema si tu flujo lo requiere.

## Variables de entorno y permisos (práctica)

- **`PATH`**: es la variable más importante para que `basilisco`/`bsk` se encuentren.
- **Permisos de ejecución**: en Linux/macOS, si descargaste un binario manualmente, puede que necesites `chmod +x`.
- **Terminal nueva**: después de instalar, abre una terminal nueva para recargar el `PATH`.

Ejemplo (Linux/macOS):

```bash
chmod +x ./basilisco ./bsk
./basilisco --version
```

## Problemas comunes de entorno

| Síntoma | Causa probable | Solución |
|---------|----------------|----------|
| `basilisco: command not found` | `PATH` no incluye el directorio del binario | Mueve el binario a una ruta en `PATH` o exporta `PATH` |
| `cargo install basilisco` falla por Rust viejo | Rust < 1.94 | `rustup update stable` |
| Fallos al compilar por enlace/cc | Falta compilador C | Instala build tools (gcc/clang/Xcode CLT) |
| `doctor` no detecta wasm target | Target no instalado | Instala el target wasm que uses |
| VS Code no encuentra BASILISCO | Editor no hereda PATH | Configura `basilisco.executable` con ruta absoluta |

## Siguiente paso

- Si necesitas configurar el manifiesto: [basilisco.toml](./basilisco-toml.md)
- Si el problema es del editor: [Configuración del editor](./editor.md)
- Para diagnóstico general: [basilisco doctor](../cli-tools/doctor.md)
