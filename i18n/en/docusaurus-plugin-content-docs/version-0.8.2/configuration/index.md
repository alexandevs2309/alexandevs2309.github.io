---
sidebar_position: 1
title: 'Configuration'
description: 'Manifest, environment variables, and editor'
---

# Configuration

> **Status:** Stable (v0.4 profile)

Configuration is centered around `basilisco.toml`; the editor is adjusted with `basilisco.executable`.

## Key concepts

- Package manifest
- Configurable preferred engine
- No mandatory hidden global configuration

## Example

```toml
[motor]
preferido = "vm"
```
