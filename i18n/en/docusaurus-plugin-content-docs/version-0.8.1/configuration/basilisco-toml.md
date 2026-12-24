---
sidebar_position: 2
title: 'basilisco.toml'
description: 'Practical reference for the basilisco.toml manifest: known fields, examples, lockfile, and TOML parser limitations'
---

# basilisco.toml

`basilisco.toml` is the project/package manifest in BASILISCO. It lives at the project root and holds metadata (name, version, license, etc.) and package-related configuration.

## What it is for

- Identify the package/project (name and version).
- Declare metadata such as description, license, or repository.
- Store project configuration (for example, engine preference).
- Serve as the base for dependency flow (`install`, `add`, `remove`, `update`) and the lockfile.

## Create a manifest

The simplest way is to initialize a project:

```bash
basilisco inicializar mi-proyecto
cd mi-proyecto
```

This creates a base structure (includes `basilisco.toml`, `hola.bsk`, and `paquetes/`).

You can also create a project/package with:

```bash
basilisco nuevo mi-paquete
```

## Minimal example

```toml
[paquete]
nombre = "mi_proyecto"
version = "0.1.0"
```

## More complete example (known fields)

```toml
[paquete]
nombre = "mi_proyecto"
version = "0.1.0"
descripcion = "Example BASILISCO project"
licencia = "Apache-2.0"
repositorio = "https://github.com/user/mi_proyecto"
```

> The fields above are the ones documented in 0.8.1 material. If your workflow uses additional fields, verify your installed version accepts them.

## Sections and fields (known)

### `[paquete]`

| Field | Practical expected type | Example | Notes |
|-------|--------------------------|---------|-------|
| `nombre` | text | `"mi_proyecto"` | Package/project identifier |
| `version` | text | `"0.1.0"` | Package version |
| `descripcion` | text | `"..."` | Optional, descriptive |
| `licencia` | text | `"Apache-2.0"` | Optional |
| `repositorio` | text | `"https://..."` | Optional |

### `[motor]` (preference)

Documented example:

```toml
[motor]
preferido = "vm"
```

- `vm`: VM/MIR (default path).
- `arbol`: Tree-Walk (fallback/alternative).

This section expresses an engine preference. For one-off CLI runs you can also use `basilisco run --motor=vm` or `--motor=arbol`.

### Dependencies

The CLI includes commands to manage dependencies:

```bash
basilisco add <package>
basilisco remove <package>
basilisco update
basilisco instalar
```

The manifest (`basilisco.toml`) and lockfile (`basilisco.lock`) participate in this flow. Since exact syntax may depend on the implemented support in your version, a safe practice is:

1. declare/manage dependencies with CLI commands;
2. review the diff in `basilisco.toml` and `basilisco.lock`;
3. confirm with `basilisco analizar`/`basilisco build` as appropriate.

## `basilisco.lock` (lockfile)

`basilisco.lock` is generated/updated when you install or manage dependencies.

Good practices:

- **Version the lockfile** in app/project repos for reproducible builds.
- **Do not hand-edit it** unless you know exactly what you are doing.
- If there are inconsistencies, regenerate using the dependency flow (`instalar`/`update`) and review the result.

## Important limitations (TOML)

BASILISCO 0.8.1 uses **manual subset TOML parsers** to read the manifest (there are two subset parsers in the toolchain). This means:

- Full compatibility with **all** advanced TOML features is not guaranteed.
- Keep the manifest simple and close to known examples.
- If a "valid TOML" manifest fails in BASILISCO, simplify the structure and retry.

## Common errors and fixes

### 1) "Invalid manifest" or parse error

**Symptoms**
- `basilisco instalar`, `basilisco build`, or project commands fail with a manifest error (exit code 3 for manifest/dependency cases).

**Likely causes**
- Malformed TOML (quotes, brackets, duplicate keys).
- TOML feature not supported by the subset parser.
- Fields written with unexpected names.

**What to do**
```bash
# Inspect the file
cat basilisco.toml

# Retry with a minimal manifest
# (keep only [paquete] nombre/version and add fields back gradually)
```

### 2) Dependencies changed but state didn't update

**Likely cause**
- Missing `instalar`/`update`, or lockfile not refreshed.

**What to do**
```bash
basilisco instalar
# or
basilisco update
```

### 3) Editor does not "see" project config

The editor is not configured via `basilisco.toml`, but via editor settings (for example `basilisco.executable` in VS Code). See [Editor configuration](./editor.md).

## Quick checklist before commit

- `basilisco.toml` has `[paquete].nombre` and `[paquete].version`.
- The file uses a simple TOML structure.
- `basilisco.lock` is up to date if the project uses dependencies.
- `basilisco analizar` or `basilisco build` (as applicable) works in your environment.
