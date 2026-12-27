---
sidebar_position: 2
title: 'CLI commands'
description: 'Complete reference for BASILISCO CLI commands, aliases, exit codes, and real examples'
---

# CLI commands

> **Status:** Stable (v0.4 core) · expanded in 0.8.x

The `basilisco` binary (alias `bsk`) is the main entry point to the toolchain. It includes execution, analysis, formatting, project/package management, diagnostics, LSP, DAP, and the REPL.

## General usage

```bash
basilisco <command> [options] [file]
bsk <command> [options] [file]
```

Built-in help:

```bash
basilisco --help
basilisco <command> --help
```

## Exit codes

| Code | Meaning | When it appears |
|------|---------|-----------------|
| `0` | OK | Execution/analysis succeeded |
| `1` | Runtime/syntax error | The program failed or has errors |
| `2` | Usage / invalid extension | Wrong arguments or unsupported extension (e.g. `.nx`) |
| `3` | Manifest/dependencies | Problems with `basilisco.toml`, lockfile, or packages |
| `4` | Internal (reserved) | Internal toolchain error |

## File extensions

| Extension | Status | Behavior |
|-----------|--------|----------|
| `.bsk` | Canonical | Recommended |
| `.nexo` | Legacy | Accepted with a stderr warning |
| `.nx` | Not supported | Rejected (exit code 2) |

## Run and analyze

### `run` / `ejecutar` / `r`

Runs a `.bsk` file (or the project entry point if no file is passed).

```bash
basilisco run hello.bsk
basilisco ejecutar hello.bsk
bsk r hello.bsk

# direct execution
bsk hello.bsk

# run the current project (reads basilisco.toml)
basilisco run
```

Useful options:

```bash
# Choose execution engine
basilisco run --motor=vm hello.bsk      # VM/MIR (default)
basilisco run --motor=arbol hello.bsk   # Tree-Walk (fallback)
```

### `analizar` / `check`

Validates syntax and types without running the program.

```bash
basilisco analizar hello.bsk
basilisco check hello.bsk
```

Use it before running for fast feedback, or in CI.

### `formatear` / `fmt`

Applies canonical AST-based formatting.

```bash
basilisco formatear hello.bsk
basilisco fmt hello.bsk
```

## Projects and dependencies

### `inicializar` / `init`

Initializes a BASILISCO project in a path (current directory by default).

```bash
basilisco init
basilisco inicializar ./my-project
```

### `nuevo` / `new`

Creates an initial file or a project from a template.

```bash
# Create an initial .bsk file
basilisco nuevo hello.bsk

# Create a project from a template
basilisco nuevo proyecto my-app --plantilla=consola
# templates: consola | inventario | tareas
```

### `instalar` / `install`

Installs dependencies declared in the project manifest.

```bash
basilisco instalar
basilisco install ./my-project
```

Generates/updates `basilisco.lock`.

### `add` / `agregar` and `update` / `actualizar`

Manages project dependencies.

```bash
basilisco add <package> [version] [--ruta=<local-path>]
basilisco update
basilisco update ./my-project
```

### `remove`

Removes a dependency from the project.

```bash
basilisco remove <dependency>
```

### `build`

Compiles a file to a native binary (generates Rust and compiles with `rustc`).

```bash
basilisco build hello.bsk

# or build the current project's entry point
basilisco build
```

> Note: `build` uses the native (Rust) backend. You need `rustc` available on the system.

### `probar` / `test`

Runs tests.

```bash
basilisco probar
basilisco probar ./tests
```

## Packages and registry

### `publish` / `publicar`

Publishes a package (registry flow).

```bash
basilisco publish
```

### `search` / `info`

```bash
basilisco search <text>
basilisco info <package>
```

### `registry`

Manages configured registries.

```bash
basilisco registry add <alias> <registry-id> <url>
basilisco registry list
basilisco registry remove <alias>
basilisco registry set-default <alias>
basilisco registry enable <alias>
basilisco registry disable <alias>
basilisco registry info <alias>
```

### `instalar-remoto`

Installs a remote artifact from metadata + URL.

```bash
basilisco instalar-remoto <metadata-url> <artifact-url> <destination>
```

### `login` / `logout` / `whoami`

```bash
basilisco login
basilisco whoami
basilisco logout
```

> **Note:** the public production remote registry is marked as not certified/verified in isolation only. Check real status before assuming production availability.

## Diagnostics and maintenance

### `doctor`

Shows environment diagnostics (version, rustc, cc, node, wasm target, etc.).

```bash
basilisco doctor
```

Use it when something fails to install, compile, or run.

### `self-update`

Updates the binary (verifies Ed25519 signature and SHA-256, with anti-downgrade protection).

```bash
basilisco self-update
```

## Developer tools

### `lsp`

Starts the LSP server over stdio (for editors).

```bash
basilisco lsp
```

### `dap`

Starts the Debug Adapter Protocol (DAP) server over stdio.

```bash
basilisco dap
```

### `depurar` / `debug`

Runs the debug flow over a file.

```bash
basilisco depurar app.bsk
basilisco depurar app.bsk --punto-funcion=main
```

### `repl`

Opens the interactive REPL (experimental).

```bash
basilisco repl
```

### `doc` / `docs`

Generates project documentation.

```bash
basilisco doc
basilisco doc ./my-project
```

### `demo`

Runs a toolchain demo.

```bash
basilisco demo
```

## Practical examples

```bash
# Typical flow
basilisco init my-project
cd my-project
basilisco run
basilisco analizar hello.bsk
basilisco formatear hello.bsk
basilisco probar

# Diagnostics
basilisco --version
basilisco doctor

# Editor / tooling
basilisco lsp
basilisco dap
```

## Important notes

- Some commands are more mature than others; the core (`run`, `analizar/check`, `formatear/fmt`, `init/inicializar`, `probar/test`, `instalar/install`) is the most stable.
- If a command does not behave as expected, confirm with `basilisco <command> --help` in your installed version.
- The 0.8.x line's stable contract prioritizes the core; advanced capabilities may vary by engine/area.
