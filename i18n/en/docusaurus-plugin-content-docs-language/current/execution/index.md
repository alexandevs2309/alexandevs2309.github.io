---
title: 'Execution Architecture'
description: 'Lexer→Parser→HIR→MIR→VM, Tree-Walk, and backends'
---

# Execution Architecture

Real pipeline: semantic analysis, HIR, and MIR with a CFG verified by `gate_hir`/`gate_mir`, a VM with limits, and a basic optimizer. Tree-Walk is the fallback (`--motor=arbol`). Native/WASM are experimental.

:::success Stable — v0.4 profile
- VM (MIR) by default
- Tree-Walk with `--motor=arbol`
- HIR/MIR verification gates
:::

:::caution Experimental — 0.8.x line
- Complete native backend
- WASM backend for the browser
:::

## Example

```bsk
# terminal: basilisco run --motor=arbol prog.bsk
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
