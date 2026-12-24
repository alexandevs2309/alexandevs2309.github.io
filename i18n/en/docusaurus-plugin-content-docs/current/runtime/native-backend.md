---
sidebar_position: 4
title: 'Native Backend'
description: 'Experimental transpilation to a native binary via rustc'
---

# Native Backend

> **Status:** Experimental (0.8.x)

`basilisco build`/`compilar` generates a native binary. Coverage is **limited**: FFI is explicitly rejected (BAS-7124).

## Key concepts

- Command: `build` / `compilar`
- No FFI
- Partial parity with VM/Tree-Walk

## Example

```bash
# terminal
basilisco build prog.bsk
```
