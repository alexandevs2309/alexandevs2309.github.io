---
title: 'Variables and Constants'
description: 'sea, var, and const: mutability and scope'
---

# Variables and Constants

`sea` infers and allows reassignment; `var` annotates; `const` freezes at compile time. Scope is block-based.

:::success Stable — v0.4 profile
- Declaration and inference
- Immutable `const`
- Block scoping
:::

:::caution Experimental — 0.8.x line
- Complex constants depending on expressions
:::

## Example

```bsk
const MAX = 3
sea i = 0
mientras i < MAX { i = i + 1 }
mostrar i
```

The full runnable reference is in the [Language Guide](/docs/language-guide/).
