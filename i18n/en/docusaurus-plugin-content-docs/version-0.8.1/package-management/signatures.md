---
sidebar_position: 4
title: 'Signatures'
description: 'Ed25519 and SHA-256 in packages'
---

# Signatures

> **Status:** Experimental (0.8.x)

Every remote download is cryptographically verified before it is decompressed or executed.

## Key concepts

- Ed25519 package signature
- SHA-256 artifact hash
- Verification failure = aborted installation

## Example

```bash
# terminal
basilisco instalar-remoto <url-del-paquete>
```
