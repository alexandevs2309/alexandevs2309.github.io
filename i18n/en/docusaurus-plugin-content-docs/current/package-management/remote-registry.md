---
sidebar_position: 3
title: 'Remote registry'
description: 'R6 server (Axum/SQLx)'
---

# Remote registry

> **Status:** Experimental — verified in isolation

The remote registry (authentication, namespaces, BPK packages) has been verified in an isolated environment; it is **not** a production public service by default.

## Key concepts

- Commands: `registry`, `login`, `logout`, `whoami`, `search`, `info`
- Registry subcommands: add/list/remove/set-default/enable/disable/info

## Example

```bash
# terminal
basilisco search mates
```
