---
sidebar_position: 4
title: 'Lockfile'
description: 'basilisco.lock: resolved versions'
---

# Lockfile

> **Status:** Stable (v0.4 profile)

The lockfile pins the resolved dependency graph. `basilisco paquetes` lists it; `basilisco actualizar` respects the locked versions.

## Key concepts

- Generated with `instalar`/`install`
- Listed with `paquetes`
- Should be versioned alongside the project

## Example

```bash
# terminal
basilisco instalar
basilisco paquetes
```
