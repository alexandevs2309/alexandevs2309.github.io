---
title: 'Colecciones'
description: 'Listas, arreglos e iteración'
---

# Colecciones

Los literales `[...]` permiten trabajar desde el primer día; `arreglo<T,N>` y la API completa de `lista<T>` son experimentales.

:::success Estable — perfil v0.4
- Literales de lista
- Indexación base 0
- Recorrido con `mientras` e índices
:::

:::caution Experimental — línea 0.8.x
- Métodos avanzados de lista en todos los motores
- Iteración funcional (`filtrar`/`mapear`/`reducir`)
:::

## Ejemplo

```bsk
sea xs = [1, 2, 3]
mostrar xs[0] + xs[2]
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
