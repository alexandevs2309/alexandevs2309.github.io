---
sidebar_position: 1
title: 'Modules and packages'
description: 'Module organization, package, and lockfile'
---

# Modules and packages

> **Status:** Stable (v0.4 profile)

Each `.bsk` file is a module. The `basilisco.toml` manifest and the `basilisco.lock` lockfile define the package and its local dependencies.

## Key concepts

- `usar "path.bsk" como alias`
- `usar "path.bsk" { name1, name2 }`
- `publico` modifier
- Local resolution: paths, `paquetes/`, `vendor/`

## Example

```bsk
usar "lib/mate.bsk" { sumar }
mostrar sumar(2, 3)
```
