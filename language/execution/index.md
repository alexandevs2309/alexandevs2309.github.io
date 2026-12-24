---
title: 'Arquitectura de ejecución'
description: 'Lexer→Parser→HIR→MIR→VM, Tree-Walk y backends'
---

# Arquitectura de ejecución

Pipeline real: análisis semántico, HIR y MIR con CFG verificado por `gate_hir`/`gate_mir`, VM con límites y optimizador básico. El Tree-Walk es el fallback (`--motor=arbol`). Nativo/WASM experimentales.

:::success Estable — perfil v0.4
- VM (MIR) por defecto
- Tree-Walk con `--motor=arbol`
- Gates de verificación HIR/MIR
:::

:::caution Experimental — línea 0.8.x
- Backend nativo completo
- Backend WASM para navegador
:::

## Ejemplo

```bsk
# terminal: basilisco run --motor=arbol prog.bsk
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
