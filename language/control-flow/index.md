---
title: 'Control de flujo'
description: 'Condicionales, bucles y coincidir'
---

# Control de flujo

`si`/`mientras` son el núcleo estable. `para cada`, rangos, `romper`/`continuar`, `intentar`/`rescatar` y `coincidir` son experimentales.

:::success Estable — perfil v0.4
- `si` / `sino si` / `sino`
- `mientras`
- `retornar` temprano
:::

:::caution Experimental — línea 0.8.x
- `para cada` con índice
- `coincidir` con guardas
- `romper`/`continuar`
:::

## Ejemplo

```bsk
si verdadero { mostrar "si" } sino { mostrar "no" }
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
