---
title: 'Funciones'
description: 'Declaración, retorno, orden superior y recursión'
---

# Funciones

Las funciones son ciudadanos de primera clase en el subconjunto soportado: se pasan como valores y pueden retornarse.

:::success Estable — perfil v0.4
- Firmas tipadas y retorno explícito
- Recursión
- Llamadas entre módulos con `usar`
:::

:::caution Experimental — línea 0.8.x
- Closures completos en todos los motores
- Parámetros por defecto/nombrados
:::

## Ejemplo

```bsk
funcion doble(n) { retornar n * 2 }
mostrar doble(21)
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
