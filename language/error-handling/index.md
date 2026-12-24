---
title: 'Manejo de errores'
description: 'intentar/rescatar, error y propagación'
---

# Manejo de errores

El modelo experimental usa `intentar`/`rescatar` y `error` con objetos `{tipo, mensaje, causa}`. Sin garantía en backends experimentales.

:::success Estable — perfil v0.4
- Errores de runtime/sintaxis con ubicación (código 1 de CLI)
- Validación con `analizar` antes de ejecutar
:::

:::caution Experimental — línea 0.8.x
- `intentar`/`rescatar` completo
- Tipo `Resultado<T,E>` como idioma general
:::

## Ejemplo

```bsk
intentar { error "ejemplo" } rescatar e { mostrar e.mensaje }
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
