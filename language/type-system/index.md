---
title: 'Sistema de tipos'
description: 'Inferencia, genéricos, structs, enums y traits'
---

# Sistema de tipos

Tipado estático con inferencia: el compilador deduce tipos y verifica HIR/MIR antes de ejecutar. La capa avanzada (genéricos con monomorfización, ADTs, traits) es experimental.

:::success Estable — perfil v0.4
- `entero`, `real` decimal, `texto`, `booleano`, `nulo`
- Inferencia desde literales y anotaciones opcionales
- Verificación en `analizar`
:::

:::caution Experimental — línea 0.8.x
- `arreglo<T,N>`, `lista<T>` completas
- Traits y cotas en genéricos
- Pattern matching exhaustivo avanzado
:::

## Ejemplo

```bsk
var edad: entero = 25
mostrar edad
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
