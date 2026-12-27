---
sidebar_position: 5
title: 'WASM Backend'
description: 'Experimental wasm32-unknown-unknown'
---

# WASM Backend

> **Status:** Experimental (0.8.x)

The WebAssembly backend compiles to `wasm32-unknown-unknown` with limited coverage. It does **not** imply browser execution: the live playground requires a deployed runtime that is not published today.

## Key concepts

- Target: `wasm32-unknown-unknown`
- No FFI (BAS-7124)
- `basilisco doctor` reports the wasm target

## Example

```bash
# terminal
basilisco doctor
```
