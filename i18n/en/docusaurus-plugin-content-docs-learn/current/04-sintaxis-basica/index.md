---
sidebar_position: 4
title: 'Basic syntax'
description: 'Master keywords, identifiers, comments, and literals.'
---

# Chapter 4: Basic syntax

> **Status:** Stable (v0.4 profile)

## Objective

Master keywords, identifiers, comments, and literals.

## Explanation

Statements do not require a semicolon. Comments use `#`. Real literals are exact decimals: `0.1 + 0.2` equals `0.3`.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
# This is a comment
sea precio = 0.1 + 0.2
mostrar precio
```

## Expected output

```
0.3
```

## Common mistakes

- Using a keyword (`funcion`, `sea`…) as a variable name
- Expecting binary floating-point behavior for reals

Next chapter: **Variables and types** (use the navigation below).
