---
sidebar_position: 3
title: 'CLI configuration'
description: 'How the BASILISCO CLI is configured: basilisco.toml, basilisco.lock, and editor settings for the binary'
---

# CLI configuration

The BASILISCO CLI (`basilisco` / `bsk`) mainly uses two project files: `basilisco.toml` (manifest) and `basilisco.lock` (lockfile). Editor configuration is separate: the editor needs to know which binary to run.

## Summary

| What you configure | Where | Example |
|--------------------|-------|---------|
| Project metadata/config | `basilisco.toml` | name, version, license, preferred engine |
| Resolved dependency state | `basilisco.lock` | generated/updated by CLI |
| Binary used by VS Code | VS Code `settings.json` | `"basilisco.executable": "bsk"` |

## 1) Project manifest (`basilisco.toml`)

The manifest lives at the project root.

Minimal example:

```toml
[paquete]
nombre = "mi_proyecto"
version = "0.1.0"
```

Example with extra metadata (known fields):

```toml
[paquete]
nombre = "mi_proyecto"
version = "0.1.0"
descripcion = "Example"
licencia = "Apache-2.0"
repositorio = "https://github.com/user/mi_proyecto"
```

Documented engine preference example:

```toml
[motor]
preferido = "vm"
```

### Commands that usually interact with the manifest

```bash
basilisco inicializar mi-proyecto   # create a base project
basilisco instalar                  # install dependencies
basilisco add <package>             # add dependency
basilisco remove <package>          # remove dependency
basilisco update                    # update dependencies
```

> **Important:** BASILISCO 0.8.1's manifest parser supports a **TOML subset** (there are two manual subset parsers in the toolchain). Keep the file simple and close to known examples.

## 2) Lockfile (`basilisco.lock`)

`basilisco.lock` stores resolved dependency state so the project is reproducible.

Good practices:

- Commit it in apps/projects.
- Do not edit it manually.
- If you change dependencies, use the CLI (`instalar`, `add`, `remove`, `update`) and review the diff.

## 3) Editor configuration (VS Code)

This does **not** go in `basilisco.toml`. Configure it in VS Code:

```json
{
  "basilisco.executable": "bsk"
}
```

You can also use an absolute path:

```json
{
  "basilisco.executable": "/usr/local/bin/bsk"
}
```

Notes:
- `basilisco.path` is deprecated (old alias of `executable`).
- Official extension is `alexandevs.basilisco` (0.3.2 published; 0.4.0 local not published).

## 4) System environment

The CLI depends on the environment to find tools. The most important is `PATH`.

Useful checks:

```bash
basilisco --version
which basilisco
basilisco doctor
```

`basilisco doctor` reports version, `rustc`, `cc`, `node`, and detected wasm target.

## End-to-end example

```bash
# Create project
basilisco inicializar demo
cd demo

# Review config
cat basilisco.toml

# Check environment
basilisco doctor

# Work with code
basilisco formatear hola.bsk
basilisco analizar hola.bsk
basilisco run hola.bsk
```

## Common problems

| Problem | Cause | Fix |
|---------|-------|-----|
| Manifest/dependency error (exit code 3) | Invalid TOML or unsupported by subset | Simplify `basilisco.toml` and retry |
| VS Code can't run BASILISCO | Binary not found | Set `basilisco.executable` |
| `basilisco` not found in terminal | Incomplete `PATH` | Reinstall/adjust PATH and open a new terminal |
| Missing tools reported by `doctor` | Incomplete environment | Install only what your workflow needs |

## See also

- [basilisco.toml](../configuration/basilisco-toml.md)
- [Environment](../configuration/environment.md)
- [Editor configuration](../configuration/editor.md)
