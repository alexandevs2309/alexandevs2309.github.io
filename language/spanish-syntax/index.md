---
title: 'Sintaxis española'
description: 'Palabras clave y convenciones en español'
---

# Sintaxis española

Las palabras clave son españolas (`funcion`, `sea`, `retornar`, `mostrar`, `si`, `mientras`, `para cada`…). Los identificadores admiten el alfabeto completo y se recomienda `snake_case` en español.

:::success Estable — perfil v0.4
- Palabras clave reservadas de control y declaración
- Comentarios con `#`
- Sin punto y coma obligatorio
:::

:::caution Experimental — línea 0.8.x
- Cobertura de `para cada` fuera de la VM
:::

## Ejemplo

```bsk
para cada n en [1, 2, 3] { mostrar n }
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
