---
title: 'Variables y constantes'
description: 'sea, var y const: mutabilidad y alcance'
---

# Variables y constantes

`sea` infiere y permite reasignar; `var` anota; `const` congela en compilación. El alcance es de bloque.

:::success Estable — perfil v0.4
- Declaración e inferencia
- `const` inmutable
- Alcance por bloques
:::

:::caution Experimental — línea 0.8.x
- Constantes complejas dependientes de expresiones
:::

## Ejemplo

```bsk
const MAX = 3
sea i = 0
mientras i < MAX { i = i + 1 }
mostrar i
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
