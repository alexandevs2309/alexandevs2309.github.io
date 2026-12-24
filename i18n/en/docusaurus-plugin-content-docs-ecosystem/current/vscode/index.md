---
title: 'VS Code extension'
description: 'Official BASILISCO extension on VS Code Marketplace: syntax, diagnostics, LSP, DAP, and formatting'
---

# VS Code extension

> **Verified status:** Published on VS Code Marketplace (**v0.3.2**). Local version 0.4.0 exists in the repo but is **not published**.

The official BASILISCO VS Code extension **is available** on Marketplace.

## Install

- **Marketplace:** [alexandevs.basilisco](https://marketplace.visualstudio.com/items?itemName=alexandevs.basilisco)
- **ID:** `alexandevs.basilisco`
- **Publisher:** `alexandevs`
- **Published version:** `0.3.2`

```bash
code --install-extension alexandevs.basilisco
```

## What it includes

| Feature | Status |
|---------|--------|
| Syntax highlighting (TextMate) | ✅ |
| Diagnostics (LSP) | ✅ |
| Autocomplete / hover / go to definition | ✅ |
| References and symbols | ✅ |
| Formatting | ✅ |
| Debugging (DAP) | ✅ |
| Snippets / folding / CodeLens | ✅ |

## Requirement

You need the `basilisco` or `bsk` binary installed and available in PATH (or configured via `basilisco.executable`).

```bash
basilisco --version
```

## Configuration

```json
{
  "basilisco.executable": "bsk"
}
```

`basilisco.path` exists as a deprecated alias.
