---
title: 'Package manager'
description: 'Local dependencies, lockfile, and publishing'
---

# Package manager

> **Verified status:** Stable (local) · Experimental (remote/publishing)

## Overview

| Aspect | Details |
|--------|---------|
| Manifest | `basilisco.toml` |
| Lockfile | `basilisco.lock` |
| Commands | `inicializar`, `agregar`, `instalar`, `paquetes`, `actualizar`, `publicar` |
| TOML limitation | Two manual subset parsers: full TOML compatibility is not promised |

## Example / usage

```bash
basilisco inicializar mi_app
basilisco instalar
```
