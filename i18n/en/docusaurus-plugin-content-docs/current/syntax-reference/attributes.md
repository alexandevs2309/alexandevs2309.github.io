---
sidebar_position: 8
title: 'Attributes'
description: 'Directives and experimental attributes'
---

# Attributes

> **Status:** Experimental (0.8.x)

Attributes allow annotating functions and profile/engine directives. Coverage varies by engine; always verify with `basilisco analizar`.

## Key concepts

- Profile (`v0.4`) and engine (`vm`/`arbol`) directives
- Attributes such as `#[test]` for tests
- Native/WASM backends reject subsets (BAS-7124)

## Example

```bsk
#![perfil = "v0.4"]
```

## Notes and limitations

- Do not declare a feature stable based solely on an attribute
