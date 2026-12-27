---
sidebar_position: 2
title: 'VM (MIR)'
description: 'Preferred MIR-based engine with CFG'
---

# VM (MIR)

> **Status:** Stable (v0.4 profile)

The VM executes MIR code (mid-level intermediate representation) with a verified control flow graph.

## Key concepts

- Default engine (`MOTOR_PREFERIDO = "vm"`)
- MIR verifier before execution
- Step and depth limits

## Example

```bash
# terminal
basilisco run --motor=vm prog.bsk
```
