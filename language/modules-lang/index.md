---
title: 'Módulos (lenguaje)'
description: 'usar, publico y organización de paquetes'
---

# Módulos (lenguaje)

Un archivo es un módulo; el paquete se declara en `basilisco.toml` y se bloquea con `basilisco.lock`.

:::success Estable — perfil v0.4
- `usar` con alias y selectivo
- `publico`
- Ciclos detectados
- Resolución local (`paquetes/`, `vendor/`)
:::

:::caution Experimental — línea 0.8.x
- Registro remoto público productivo
- Compatibilidad TOML total del manifiesto
:::

## Ejemplo

```bsk
usar "lib/mate.bsk" como mate
mostrar mate.PI
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
