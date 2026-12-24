---
title: 'Remote registry'
description: 'R6 registry with signed BPK packages'
---

# Remote registry

> **Verified status:** Experimental — verified in an isolated environment, no public production service

## Overview

| Aspect | Details |
|--------|---------|
| Format | BPK with Ed25519 + SHA-256 signature |
| Commands | `registry`, `login`, `instalar-remoto`, `search`, `info` |
| Status | Verified in isolation (phase 12 approved) |

## Example / usage

```bash
basilisco instalar-remoto <url>
```
