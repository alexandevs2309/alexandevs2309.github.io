---
sidebar_position: 5
title: 'Publishing'
description: 'Publishing packages (publish/publicar)'
---

# Publishing

> **Status:** Experimental (0.8.x)

Publishing (`publish`/`publicar`) and the remote registry exist in the toolchain; the production public service is **not** deployed by default.

## Key concepts

- `basilisco publish` / `publicar`
- Remote R6 registry verified only in an isolated environment
- Ed25519 signatures + SHA-256 in BPK packages

## Example

```bash
# terminal
basilisco publish
```

## Notes and limitations

- If a command in the CLI contract is listed as a candidate, verify it with `--help` in your version
