---
sidebar_position: 1
title: 'Introduction'
description: 'Understand what BASILISCO is, its real status (0.8.1, 0.x line), and its architecture (VM + Tree-Walk).'
---

# Chapter 1: Introduction

> **Status:** Stable (v0.4 profile) + experimental (0.8.x)

## Objective

Understand what BASILISCO is, its real status (0.8.1, 0.x line), and its architecture (VM + Tree-Walk).

## Explanation

BASILISCO is a Spanish-language, open-source (Apache-2.0) programming language implemented in Rust. Normal execution uses the VM (MIR) and Tree-Walk acts as a fallback. The v0.4 profile guarantees a bounded subset; the rest of the 0.8.x line is experimental.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
mostrar "Hola desde BASILISCO"
```

## Expected output

```
Hola desde BASILISCO
```

## Common mistakes

- Confusing "experimental" with "nonexistent": it means variable coverage, not total absence
- Looking for the `nexo` crate on crates.io: the official crate is `basilisco`

Next chapter: **Installation** (use the navigation below).
