---
sidebar_position: 1
title: 'Package management'
description: 'Dependency workflow in BASILISCO 0.8.1: stable local resolution, lockfile, and experimental remote install with cryptographic verification'
---

# Package management

> **Status:** Stable (local) · Experimental (remote)

Package management in BASILISCO covers two levels:

- **Local (stable)**: resolution by project paths/directories (`paquetes/`, `vendor/`) with locking in `basilisco.lock`.
- **Remote (experimental)**: install from a remote registry with Ed25519 + SHA-256 verification, validated in an isolated environment.

For 0.8.1, treat the local flow as the working baseline and remote as a controlled experimental capability.

## Key concepts

- **`instalar` / `install`**: resolves local dependencies and generates/updates the lockfile.
- **`agregar` / `add`**: adds a dependency to the project.
- **`remove`**: removes a dependency from the project.
- **`actualizar` / `update`**: updates while respecting locks.
- **`instalar-remoto`**: installs a remote package verifying Ed25519 signature and SHA-256 hash.

## Local flow (stable)

### 1. Initialize project

```bash
# terminal
basilisco inicializar mi_app
```

### 2. Add a local dependency

```bash
# terminal
basilisco agregar ./mi_lib
```

### 3. Resolve dependencies

```bash
# terminal
basilisco instalar
```

This resolves the local graph and writes `basilisco.lock`.

### 4. Update with control

```bash
# terminal
basilisco actualizar
```

## Local resolution: where dependencies come from

The stable flow is based on:

- **Paths**: dependencies referenced by path (for example a library inside the repo or a relative path).
- **`paquetes/`**: project directory used by the package flow.
- **`vendor/`**: local location supported by local resolution.

The goal is that resolution does not depend on an external service for the stable use case.

## Remote flow (experimental)

The toolchain includes remote installation with cryptographic verification:

```bash
# terminal
basilisco instalar-remoto <package-url>
```

Before accepting the package, the remote flow verifies:

- **Ed25519** signature;
- **SHA-256** integrity.

If verification fails, installation aborts.

> The remote registry (R6) was verified in an isolated environment. There is no public production service deployed by default.

## Registry commands (experimental)

The CLI exposes registry-related commands:

- `registry` (registry management)
- `login`
- `logout`
- `whoami`
- `search`
- `info`

Documented `registry` subcommands:

- `add`
- `list`
- `remove`
- `set-default`
- `enable`
- `disable`
- `info`

Example:

```bash
# terminal
basilisco search mates
```

> Use `basilisco registry --help` and `basilisco <command> --help` to confirm exact syntax in your version.

## Surface by status

| Capability | Status | Notes |
|---|---|---|
| Local resolution by paths/`paquetes/`/`vendor/` | Stable | Recommended baseline in 0.8.1 |
| `basilisco.lock` | Stable | Version it with the project |
| `add`/`remove`/`instalar`/`update` | Stable | Local flow |
| `instalar-remoto` | Experimental | Verifies Ed25519 + SHA-256 |
| Remote registry R6 | Experimental | Verified in isolation, not public by default |
| `publish`/`publicar` | Experimental | See [Publishing](../modules/publishing.md) |

## Good practices

- Version `basilisco.toml` and `basilisco.lock` together.
- Prefer local/path dependencies for reproducible flows in 0.8.1.
- Treat any remote integration as experimental and controlled.
- Verify CLI help (`--help`) before automating remote commands.
- Do not disable or skip signature/integrity verification in remote flows.

## Limitations and status

- **No public production registry by default**.
- **Remote is experimental**: commands/operation may vary by environment/version.
- **Security**: remote install depends on cryptographic verification; a failed check must stop installation.

## Common mistakes

- **Confusing public expectation with experimental status**: toolchain supports the flow, but that does not imply a public service is available.
- **Not running `instalar` after `add`**: lockfile won't reflect the change.
- **Losing the lockfile**: reduces reproducibility.
- **Using `instalar-remoto` without understanding source**: verify package/URL provenance in addition to signature.
- **Assuming undocumented flags**: confirm with `--help`.

## See also

- [BPK format](./bpk-format.md)
- [Signatures](./signatures.md)
- [Remote registry](./remote-registry.md)
- [Packages (modules)](../modules/packages.md)
