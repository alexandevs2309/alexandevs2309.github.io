---
sidebar_position: 6
title: 'Optimization'
description: 'Basic VM optimizer'
---

# Optimization

> **Status:** Stable (v0.4 profile)

The VM applies basic optimizations over MIR after verification. No benchmarks are published: any performance figures must be measured in your environment.

## Key concepts

- Conservative optimizations
- Verification before optimization
- No declared performance guarantees

## Example

```bash
# terminal
basilisco analizar prog.bsk   # verifica HIR/MIR sin ejecutar
```
