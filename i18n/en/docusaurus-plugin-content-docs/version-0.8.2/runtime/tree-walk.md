---
sidebar_position: 3
title: 'Tree-Walk Interpreter'
description: 'Direct AST interpreter as a fallback'
---

# Tree-Walk Interpreter

> **Status:** Stable (v0.4 profile)

The Tree-Walk evaluates the AST directly. It is the official fallback via `--motor=arbol` and the semantic parity reference.

## Key concepts

- No MIR phase
- Same semantics in the v0.4 profile subset
- Useful for debugging engine differences

## Example

```bash
# terminal
basilisco run --motor=arbol prog.bsk
```
