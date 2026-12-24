---
sidebar_position: 4
title: 'Editor configuration'
description: 'Editor configuration reference for BASILISCO: VS Code settings, generic LSP, and DAP'
---

# Editor configuration

This page is the editor configuration reference for BASILISCO 0.8.1. For a step-by-step getting-started guide, also see [Editor setup (Getting started)](../getting-started/editor-setup.md).

## VS Code (official extension)

### Extension identity

- **Name**: BASILISCO
- **ID**: `alexandevs.basilisco`
- **Publisher**: `alexandevs`
- **Version published on Marketplace**: `0.3.2`
- **Local repo version (not published)**: `0.4.0`

### Available settings

| Setting | Type | Default | Status | Description |
|---------|------|---------|--------|-------------|
| `basilisco.executable` | string | `bsk` | Active | Binary used by the extension for LSP, DAP, and formatting |
| `basilisco.path` | string | - | **Deprecated** | Old alias of `executable` |

Example (`.vscode/settings.json` or Settings UI):

```json
{
  "basilisco.executable": "bsk"
}
```

Example with absolute path (useful when VS Code does not inherit your `PATH`):

```json
{
  "basilisco.executable": "/usr/local/bin/bsk"
}
```

On Windows:

```json
{
  "basilisco.executable": "C:\\\\Users\\\\your_user\\\\.basilisco\\\\bin\\\\bsk.exe"
}
```

### Extension commands

| Command | Title | Use |
|---------|-------|-----|
| `basilisco.runFile` | BASILISCO: Run file | Runs the active file |
| `basilisco.checkFile` | BASILISCO: Analyze current file | Analysis without execution |
| `basilisco.formatFile` | BASILISCO: Format file | Formats the active file |

### Requirements

- VS Code `^1.85.0` (README) / `^1.60.0` (`package.json`)
- `basilisco` or `bsk` installed and accessible
- `.bsk` extension for the canonical flow

## Generic LSP (other editors)

BASILISCO includes an LSP server over stdio:

```bash
basilisco lsp
```

### Configuration template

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

Adapt field names to your editor/LSP client format.

### Practical notes

- **Binary path:** if the editor runs with a different `PATH`, use an absolute path to `basilisco`.
- **Project root:** configure `rootPatterns` so the server gets the right context (especially with `basilisco.toml`).
- **Manual test:** if the editor doesn't connect, run `basilisco lsp` in a terminal to verify the binary starts.

## DAP (debugging)

BASILISCO exposes a Debug Adapter Protocol (DAP) adapter. Editor config uses type `bas-dap`.

Example configuration:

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

### Example fields

| Field | Meaning |
|-------|---------|
| `type` | Adapter type (`bas-dap`) |
| `request` | Launch mode (`launch`) |
| `name` | Name shown in editor |
| `program` | File to debug (usually current file) |
| `cwd` | Working directory |

> **0.8.1 status:** LSP and DAP are experimental. If debugging fails, first confirm `basilisco run` and `basilisco analizar` work in terminal.

## Diagnostic checks

```bash
# Verify binary
basilisco --version

# Verify environment
basilisco doctor

# Test LSP manually (stdio)
basilisco lsp
```

If `basilisco lsp` starts and waits for input (normal stdio behavior), the binary and subcommand are available.

## Common problems

| Problem | Likely cause | Fix |
|---------|--------------|-----|
| "Cannot find bsk" / LSP won't start | Binary not found | Set `basilisco.executable` with absolute path |
| Formats in terminal but not VS Code | Extension uses another binary | Check `basilisco.executable` and restart VS Code |
| No autocomplete/diagnostics | LSP not connected or file not recognized | Open a `.bsk`, check extension output, test `basilisco lsp` |
| DAP won't start | Config or experimental support | Verify `type: bas-dap` and `program`; test via CLI |
| Conflict from `basilisco.path` | Deprecated setting | Migrate to `basilisco.executable` |
