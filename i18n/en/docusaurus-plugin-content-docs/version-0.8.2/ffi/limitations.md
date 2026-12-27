---
sidebar_position: 4
title: 'FFI limitations'
description: 'E1070–E1082 errors and exclusions'
---

# FFI limitations

> **Status:** Experimental — out of guarantee

FFI does not support callbacks, C structs, variadics, opaque pointers, raw buffers, or a sandbox. The native/WASM backends reject it (BAS-7124).

## Key concepts

- Coded errors E1070–E1082
- Missing library or symbol = explicit error
- Always verify with `analizar` before distributing

## Example

```bash
# terminal
basilisco analizar con_ffi.bsk
```
