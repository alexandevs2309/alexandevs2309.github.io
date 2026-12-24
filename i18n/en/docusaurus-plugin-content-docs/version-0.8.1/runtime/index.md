---
sidebar_position: 1
title: 'Execution'
description: 'VM by default, Tree-Walk fallback, and experimental backends'
---

# Execution

> **Status:** Stable (VM/Tree-Walk) · Experimental (native/WASM)

Normal execution uses the **VM (MIR)**; `--motor=arbol` selects Tree-Walk. The native and WASM backends are experimental and reject FFI (BAS-7124).

## Key concepts

- Pipeline: Lexer → Parser → Semantic → HIR → MIR → VM
- `gate_hir()`/`gate_mir()` gates verify before execution
- VM with step/depth limits and a basic optimizer

## Example

```bash
# terminal
basilisco run prog.bsk              # VM
basilisco run --motor=arbol prog.bsk  # Tree-Walk
```
