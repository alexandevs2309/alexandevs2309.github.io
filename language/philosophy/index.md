---
title: 'Filosofía'
description: 'Por qué BASILISCO existe y qué decisiones de diseño lo definen'
---

# Filosofía

BASILISCO nace de una idea simple: programar con la misma naturalidad en español con la que se piensa el problema. Sintaxis, mensajes, documentación y aprendizaje hablan el idioma del autor. Detrás hay ingeniería clásica de lenguajes: lexer, parser, HIR/MIR con verificadores, VM y Tree-Walk.

:::success Estable — perfil v0.4
- Sintaxis en español como primera clase, no como traducción
- Perfil v0.4 acotado y verificable (ADR-0015)
- Toolchain propio: CLI, LSP, DAP, REPL, formateador
:::

:::caution Experimental — línea 0.8.x
- Genéricos, ADTs/traits y pattern matching
- Backends nativo y WASM
- FFI y concurrencia completas
:::

## Ejemplo

```bsk
funcion saludar(nombre) { retornar "Hola, " + nombre }
mostrar saludar("BASILISCO")
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
