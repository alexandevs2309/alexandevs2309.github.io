---
sidebar_position: 1
title: 'Troubleshooting'
description: 'Symptom-based diagnosis'
---

# Troubleshooting

> **Status:** Stable (v0.4 profile)

Start with `basilisco doctor`, confirm the `.bsk` extension, and reproduce with `basilisco analizar`.

## Key concepts

- Exit codes 0–4 indicate the type of failure
- The `.nx` extension explains exit code 2
- Also run with `--motor=arbol` to isolate the engine

## Example

```bash
# terminal
basilisco doctor
basilisco analizar prog.bsk
```
