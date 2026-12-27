---
sidebar_position: 2
title: 'BPK format'
description: 'Signed packages'
---

# BPK format

> **Status:** Experimental (0.8.x)

BPK packages code and metadata with an Ed25519 signature and a SHA-256 digest that are verified when installing from a remote registry.

## Key concepts

- Ed25519 signature
- SHA-256 integrity
- Mandatory verification on remote download

## Example

```bash
# terminal
basilisco instalar-remoto <url>
```
