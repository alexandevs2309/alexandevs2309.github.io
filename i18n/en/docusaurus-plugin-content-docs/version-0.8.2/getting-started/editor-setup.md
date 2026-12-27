---
sidebar_position: 3
title: 'Editor Setup'
description: 'Set up your editor for BASILISCO'
---

# Editor Setup

## VS Code (recommended)

The official BASILISCO extension **is published** on the Marketplace (v0.4.0, verified via the Marketplace API on 2026-12-24).

- **Marketplace:** [alexandevs.basilisco](https://marketplace.visualstudio.com/items?itemName=alexandevs.basilisco)
- **ID**: `alexandevs.basilisco`
- **Publisher**: `alexandevs`
- **Published version**: 0.4.0
- **Repo version**: 0.4.0 (`editors/vscode-basilisco/`)

### Features

| Feature | Provider | Status |
|---------|-----------|--------|
| Syntax highlighting | TextMate | ✅ Stable |
| Diagnostics | LSP | ✅ Stable |
| Autocompletion | LSP | ✅ Stable |
| Hover (information) | LSP | ✅ Stable |
| Go to definition | LSP | ✅ Stable |
| References | LSP | ✅ Stable |
| Document/workspace symbols | LSP | ✅ Stable |
| Formatting | LSP / CLI | ✅ Stable |
| Debugging | DAP | ✅ Stable |
| Snippets | Local | ✅ Stable |
| Folding | Local | ✅ Stable |
| "Run" CodeLens | Local | ✅ Stable |

### Configuration

```json
{
  "basilisco.executable": "bsk",
  "basilisco.path": "/custom/path/bsk"
}
```

- `basilisco.executable` (default: `bsk`) — Binary to use for LSP/DAP/formatting
- `basilisco.path` — **Deprecated**, alias of `executable`

### Available commands

| Command | Title | Description |
|---------|--------|-------------|
| `basilisco.runFile` | BASILISCO: Run file | Runs the current file |
| `basilisco.checkFile` | BASILISCO: Analyze current file | Type-check without running |
| `basilisco.formatFile` | BASILISCO: Format file | Formats with `basilisco formatear` |

### Requirements

- VS Code `^1.85.0` (README) / `^1.60.0` (package.json)
- `basilisco` or `bsk` binary in PATH (or configured in `basilisco.executable`)

## Other editors (generic LSP)

Any editor with LSP support can connect to `basilisco lsp`:

```json
{
  "languageServers": {
    "basilisco": {
      "command": "basilisco",
      "args": ["lsp"],
      "filetypes": ["basilisco"],
      "rootPatterns": ["basilisco.toml", ".git"]
    }
  }
}
```

## DAP (Debug Adapter Protocol)

For debugging, use `basilisco dap` (type `bas-dap`):

```json
{
  "configurations": [
    {
      "type": "bas-dap",
      "request": "launch",
      "name": "Debug BASILISCO",
      "program": "${file}",
      "cwd": "${workspaceFolder}"
    }
  ]
}
```

## Verify LSP installation

```bash
basilisco lsp
# Starts LSP server on stdio (for manual testing)
```

## VS Code extension - local vs published version

| Version | Status | Differences |
|---------|--------|-------------|
| 0.4.0 | Published (Marketplace, current) | Syntax, LSP/DAP, formatting |
| 0.3.2 | Published (previous) | Syntax + local capabilities only |

Version 0.4.0 is both on the Marketplace and in `editors/vscode-basilisco/` of the main repository.
