---
sidebar_position: 3
title: 'Environment'
description: 'System requirements for BASILISCO 0.8.1: PATH, Rust, C compiler, Node, wasm target, and doctor diagnostics'
---

# Environment

This page describes what your system needs to run BASILISCO 0.8.1 depending on installation method and workflow (run scripts only, compile from source, use wasm-related tooling, etc.).

## Quick summary

| Scenario | What you need |
|----------|---------------|
| Use precompiled binary (`.deb`, `.tar.gz`, `.msi`, script) | `basilisco`/`bsk` binary on `PATH` (Rust not required) |
| Install with `cargo install basilisco` | Rust 1.94+ and Cargo toolchain |
| Build from source (`git clone` + `cargo build`) | Rust 1.94+ and, for some flows, C compiler (`cc`) |
| Diagnose environment issues | `basilisco doctor` |

## Binaries and PATH

BASILISCO ships with two equivalent binaries:

- `basilisco`
- `bsk` (alias)

To check your system can find them:

```bash
basilisco --version
bsk --version
which basilisco    # Linux/macOS
which bsk          # Linux/macOS
```

On Windows (PowerShell):

```powershell
basilisco --version
bsk --version
Get-Command basilisco
Get-Command bsk
```

If you installed manually from `.tar.gz`, make sure to move binaries to a directory on `PATH` (e.g. `/usr/local/bin`) or add their folder to `PATH`.

## Rust (only when compiling/installing via Cargo)

Precompiled binaries **do not** require Rust.

You need **Rust 1.94+** if you:

- install with `cargo install basilisco`;
- compile from source.

Check:

```bash
rustc --version
cargo --version
```

If Rust is outdated:

```bash
rustup update stable
```

## C compiler (`cc`)

`basilisco doctor` reports whether it detects a C compiler (`cc`). This matters for flows that depend on FFI/linking or native compilation.

Manual check (Linux/macOS):

```bash
cc --version
```

Install examples:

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

`basilisco doctor` also reports `node`. Having Node installed can be useful for tooling environments; not all basic `.bsk` execution flows require it.

Check:

```bash
node --version
```

## WASM target (when applicable)

`doctor` reports whether a wasm target is detected. This only matters if you work with WebAssembly-related flows.

Typical Rust check:

```bash
rustup target list --installed
```

If you need the common Rust wasm target:

```bash
rustup target add wasm32-unknown-unknown
```

> Install only the targets you actually need.

## Diagnose with `basilisco doctor`

`doctor` is the main tool to inspect the environment:

```bash
basilisco doctor
```

It checks (per 0.8.1 toolchain output):

- BASILISCO version;
- `rustc` presence/version;
- C compiler (`cc`) presence;
- `node` presence;
- detected wasm target.

### How to interpret results

- **Everything present**: your environment is ready for most flows.
- **Missing `rustc`**: you can't build from source or use `cargo install` until Rust is installed (precompiled binaries may still work).
- **Missing `cc`**: may affect builds/links that depend on native toolchain.
- **Missing `node` or wasm target**: only a problem if your workflow needs it.

## Environment variables and permissions (practice)

- **`PATH`**: the most important variable for `basilisco`/`bsk` to be found.
- **Execution permissions**: on Linux/macOS, a manually downloaded binary may need `chmod +x`.
- **New terminal**: after install, open a new terminal to reload `PATH`.

Example (Linux/macOS):

```bash
chmod +x ./basilisco ./bsk
./basilisco --version
```

## Common environment problems

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| `basilisco: command not found` | `PATH` doesn't include binary directory | Move binary to a PATH dir or export `PATH` |
| `cargo install basilisco` fails due to old Rust | Rust < 1.94 | `rustup update stable` |
| Build fails due to linker/cc | Missing C compiler | Install build tools (gcc/clang/Xcode CLT) |
| `doctor` doesn't detect wasm target | Target not installed | Install the wasm target you use |
| VS Code can't find BASILISCO | Editor doesn't inherit PATH | Set `basilisco.executable` with absolute path |

## Next step

- Manifest config: [basilisco.toml](./basilisco-toml.md)
- Editor issue: [Editor setup](./editor.md)
- General diagnostics: [basilisco doctor](../cli-tools/doctor.md)
