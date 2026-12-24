---
title: 'Interoperabilidad (lenguaje)'
description: 'Puente ABI C con límites explícitos'
---

# Interoperabilidad (lenguaje)

Fase 11 aprobada: `cargar_ffi`/`llamar_ffi`/`descargar_ffi` para escalares y texto. Errores E1070–E1082. Sin sandbox.

:::success Estable — perfil v0.4
- Escalares y texto
- Verificación de biblioteca y símbolo
:::

:::caution Experimental — línea 0.8.x
- Callbacks y structs C
- Variadics, punteros opacos y buffers crudos
- FFI en backends nativo/WASM (BAS-7124)
:::

## Ejemplo

```bsk
sea m = cargar_ffi("m")
mostrar llamar_ffi(m, "sqrt", [64.0], "real")
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
