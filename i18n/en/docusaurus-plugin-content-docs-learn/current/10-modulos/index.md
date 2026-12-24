---
sidebar_position: 10
title: 'Modules'
description: 'Split a program into files with `usar` and `publico`, and create projects with `inicializar`.'
---

# Chapter 10: Modules

> **Status:** Stable (v0.4 profile)

## Objective

Split a program into files with `usar` and `publico`, and create projects with `inicializar`.

## Explanation

`usar "ruta.bsk" como alias` or `usar "ruta.bsk" { simbolo }`. Only what is marked `publico` is importable. `basilisco inicializar proyecto` creates `basilisco.toml`, `hola.bsk`, and `paquetes/`; `basilisco instalar` generates `basilisco.lock`.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
# lib/mate.bsk
publico funcion sumar(a, b) { retornar a + b }

# main.bsk
usar "lib/mate.bsk" { sumar }
mostrar sumar(2, 3)
```

## Expected output

```
5
```

## Common mistakes

- Importing a symbol that is not `publico`
- Import cycles (detected at compile time)

Next chapter: **Error handling** (use the navigation below).
