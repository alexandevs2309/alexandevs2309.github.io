---
sidebar_position: 4
title: 'Migration from .nexo'
description: 'How to migrate projects and files from the legacy .nexo extension to .bsk, and what the historical name change means'
---

# Migration from .nexo

BASILISCO uses `.bsk` as the canonical extension. If you come from older versions or examples, you may find `.nexo` files or references to the historical name "Nexo". This guide explains what still works, what doesn't, and how to migrate safely.

## Quick summary

| Case | Status in 0.8.1 | What to do |
|------|------------------|------------|
| `file.bsk` | ✅ Canonical | Always use |
| `file.nexo` | ⚠️ Legacy (accepted with warning) | Rename to `.bsk` |
| `file.nx` | ❌ Not supported | Rename to `.bsk` (exit code 2 if used) |
| `basilisco` crate | ✅ Correct | Use `cargo install basilisco` |
| `nexo` crate | ❌ Not the crate name | Do not use to install BASILISCO toolchain |

## Context: "Nexo" is the historical name

The project was historically named "Nexo" (and the repo keeps that URL/name on GitHub). The current language/toolchain name is **BASILISCO**.

That means you may see both:
- current name: BASILISCO
- current binary: `basilisco` (alias `bsk`)
- current canonical extension: `.bsk`
- historical references: "Nexo" / `.nexo`

## What happens if you use `.nexo` today

BASILISCO 0.8.1 still accepts `.nexo` files, but in legacy compatibility mode and emits a warning to stderr.

```bash
basilisco run program.nexo
# The program may run, but you'll see a legacy-extension warning.
```

### Recommendation
Migrate to `.bsk` to:
- avoid warnings;
- use the project's canonical convention;
- reduce confusion in editors, scripts, and docs.

## What happens if you use `.nx`

`.nx` is not supported. The CLI fails with usage/invalid extension error (**exit code 2**).

```bash
basilisco run program.nx
# Fails (exit code 2)
```

Fix: rename to `.bsk`.

## Step-by-step migration (single file)

### 1) Rename the file

```bash
mv program.nexo program.bsk
```

### 2) Validate analysis

```bash
basilisco analizar program.bsk
```

### 3) Run

```bash
basilisco run program.bsk
```

## Step-by-step migration (project)

### 1) Rename source files

On Linux/macOS, find `.nexo` files:

```bash
find . -name "*.nexo"
```

Rename one by one (recommended) so you can review changes:

```bash
mv src/main.nexo src/main.bsk
```

### 2) Update scripts and commands

Review shell scripts, Makefiles, CI tasks, and internal docs:

- `basilisco run file.nexo` -> `basilisco run file.bsk`
- `*.nexo` references -> `*.bsk`

### 3) Update editor configuration

If your editor was manually associated with `.nexo`, add/use `.bsk` as the main extension. In VS Code, the official BASILISCO extension targets BASILISCO; still prefer opening `.bsk` files as the canonical flow.

### 4) Run a quick validation

```bash
basilisco doctor
basilisco analizar main_file.bsk
basilisco run main_file.bsk
```

## Ecosystem name/identifier migration

When updating old docs or scripts, check:

- **Correct binary**: `basilisco` (or `bsk`)
- **Correct crate**: `basilisco`
- **Manifest**: `basilisco.toml`
- **Lockfile**: `basilisco.lock`

If you find old instructions using "nexo" as binary/crate name, confirm against 0.8.1 docs before using them.

## Common migration problems

| Problem | Cause | Fix |
|---------|-------|-----|
| Program runs but shows warning | Still using `.nexo` | Rename to `.bsk` |
| Fails with exit code 2 | Used `.nx` or invalid extension | Rename to `.bsk` |
| Editor doesn't recognize file | Old extension association | Open as `.bsk` and check VS Code extension |
| CI scripts fail after rename | Hardcoded `.nexo` paths | Update scripts and globs (`*.bsk`) |

## Migration checklist

- [ ] All source files use `.bsk`
- [ ] No `.nx` references remain
- [ ] Scripts/CI use `.bsk` commands
- [ ] `basilisco analizar` passes on main files
- [ ] `basilisco run` works on the project entrypoint
