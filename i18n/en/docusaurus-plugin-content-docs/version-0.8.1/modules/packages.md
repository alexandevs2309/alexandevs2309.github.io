---
sidebar_position: 3
title: 'Packages'
description: 'Project structure with basilisco.toml, paquetes/ directory, and local init/install commands'
---

# Packages

> **Status:** Stable (v0.4 profile)

A BASILISCO package is a project with a `basilisco.toml` manifest, `.bsk` code, and (optionally) local dependencies. The toolchain provides commands to create the initial structure, add dependencies, and resolve them reproducibly.

## Key concepts

- **`basilisco inicializar` / `init`**: creates the base project structure.
- **`basilisco nuevo` / `new`**: creates an initial program file/project template.
- **`basilisco instalar` / `install`**: resolves local dependencies and writes the lockfile.
- **`basilisco agregar` / `add`** and **`basilisco remove`**: manage project dependencies.
- **`basilisco.toml`**: manifest with package metadata (name, version) and dependencies.
- **`paquetes/`**: directory used by the local dependency flow.

## Typical structure

When initializing a project, you get a base like this:

```text
mi_app/
  basilisco.toml
  hola.bsk
  paquetes/
```

- `basilisco.toml` declares package identity and dependencies.
- `hola.bsk` is an example entry point to run immediately.
- `paquetes/` is where the local flow organizes dependencies.

## `basilisco.toml` manifest

The manifest identifies the package and declares dependencies. At minimum it contains metadata like name and version. Dependencies are declared in the manifest and materialized/resolved by the toolchain.

Conceptual example (exact form may vary depending on the command that generated it):

```toml
[paquete]
nombre = "mi_app"
version = "0.1.0"

[dependencias]
# local dependencies managed by the toolchain
```

> Note: treat the manifest as the declarative source. Avoid editing it inconsistently with the lockfile; after dependency changes, run `basilisco instalar`.

## Step-by-step flow

### 1. Create a project

```bash
# terminal
basilisco inicializar mi_app
```

This creates the project folder with `basilisco.toml`, `hola.bsk`, and `paquetes/`.

### 2. Run the initial program

```bash
# terminal
basilisco run mi_app/hola.bsk
```

You can also enter the project directory and run the file from there.

### 3. Add a local dependency

```bash
# terminal
basilisco agregar ./mi_lib
```

`agregar`/`add` registers the dependency in the project manifest (local flow).

### 4. Resolve and install

```bash
# terminal
basilisco instalar
```

`instalar`/`install` resolves local dependencies and writes/updates `basilisco.lock`.

## Related commands

| Command | Alias | Purpose |
|---|---|---|
| `inicializar` | `init` | Create project structure |
| `nuevo` | `new` | Create an initial file/project |
| `agregar` | `add` | Add a dependency |
| `remove` | — | Remove a dependency |
| `instalar` | `install` | Resolve local dependencies and write lockfile |
| `actualizar` | `update` | Update respecting lockfile constraints |

> If a command or alias behaves differently in your version, check `basilisco --help` or `basilisco <command> --help`.

## Local resolution

In 0.8.1, the documented stable flow is **local**:

- Dependencies are resolved by paths and project locations such as `paquetes/` or `vendor/`.
- The result is pinned in `basilisco.lock`.
- This enables reproducible builds without depending on a remote service.

For verified remote installation (experimental), see [Package management](../package-management/index.md).

## Limitations and status

- **Stable**: project initialization, manifest, local install, and lockfile.
- **Experimental**: publishing and remote registry flows; do not assume a public production registry by default.
- **Local scope**: this page documents the local flow supported by the stable profile.

## Common mistakes

- **Not running `instalar` after changing dependencies**: lockfile may become outdated relative to manifest.
- **Forgetting to version `basilisco.toml`**: collaborators can't reproduce package config.
- **Hand-editing the lockfile**: treat it as toolchain-generated.
- **Confusing `nuevo` with `inicializar`**: `inicializar` creates project structure; `nuevo` creates an initial file/project.
- **Wrong local dependency paths**: verify the path passed to `agregar` exists.

## See also

- [Lockfile](./lockfile.md)
- [Imports](./imports.md)
- [Package management](../package-management/index.md)
