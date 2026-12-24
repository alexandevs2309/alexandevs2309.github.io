---
sidebar_position: 2
title: 'Imports'
description: 'Syntax and semantics of usar in BASILISCO 0.8.1: module alias, selective import, and public visibility'
---

# Imports

> **Status:** Stable (v0.4 profile)

The `usar` statement imports a `.bsk` module to reuse its definitions. BASILISCO 0.8.1 supports two stable forms: import the whole module with an **alias**, or import specific **named symbols** with braces.

## Key concepts

- **Alias**: `usar "path.bsk" como alias` exposes the module under a local name.
- **Selective**: `usar "path.bsk" { name1, name2 }` brings in named public symbols.
- **Visibility**: only symbols marked as `publico` in the source module are importable.
- **Paths**: the import references the module file path (for example relative to the current file/project, depending on code structure).

## Form 1: module alias

Use an alias when you want to make symbol origin explicit, or when importing many things from the same module.

```bsk
usar "lib/mate.bsk" como mate

mostrar mate.sumar(2, 3)
mostrar mate.restar(10, 4)
```

Characteristics:

- The alias is the name used to access the module's public API.
- Helps avoid collisions when two modules export the same names.
- Makes provenance explicit at call site (`mate.sumar`).

### When to prefer alias

- The module exports many symbols.
- You want readability at call sites (`http.get`, `json.parse`, etc. as a general pattern).
- There is risk of name collision with local definitions.

## Form 2: selective import

Use selective import when you only need a few names and want short calls.

```bsk
usar "lib/mate.bsk" { sumar, restar }

mostrar sumar(2, 3)
mostrar restar(10, 4)
```

Characteristics:

- Only names listed in braces become available in the current scope.
- Names must be marked as `publico` in the source module.
- Reduces noise when the dependency is small and obvious.

### When to prefer selective import

- You only use 1–3 symbols.
- The name is descriptive enough without a prefix.
- You want to keep local code compact.

## Visibility and `publico`

Imports respect module boundaries:

```bsk
# util.bsk
publico funcion visible() {
  retornar "ok"
}

funcion oculta() {
  retornar "secret"
}
```

```bsk
# app.bsk
usar "util.bsk" { visible }
mostrar visible()
```

`visible` can be imported because it is `publico`. `oculta` is not part of the module API and should not be consumed from outside.

**Practical rule:** export the minimum needed. A small public surface is easier to maintain.

## Path organization

Imports are based on paths to `.bsk` files. A common pattern in small projects:

```text
mi_app/
  hola.bsk
  lib/
    mate.bsk
```

And from `hola.bsk`:

```bsk
usar "lib/mate.bsk" como mate
```

Keep paths stable and relative to project structure so code remains portable inside the repository.

## Step by step: extract a module

1. Create a new file, e.g. `lib/saludos.bsk`.
2. Move the function you want to reuse.
3. Mark it as `publico`.
4. Import it from the consumer module with `usar`.
5. Run with `basilisco run` to validate resolution.

```bsk
# lib/saludos.bsk
publico funcion saludar(nombre) {
  retornar "Hola, " + nombre
}
```

```bsk
# hola.bsk
usar "lib/saludos.bsk" { saludar }
mostrar saludar("Basilisco")
```

## Limitations and status

- **Stable (v0.4 profile)**: the two `usar` forms shown above are the documented stable base.
- **Public symbols only**: no access to private members from another module.
- **Local resolution**: examples assume modules present in project/local paths. For dependencies managed by the package, combine this with `basilisco.toml` and `basilisco instalar` (see [Packages](./packages.md)).

## Common mistakes

- **Importing a non-public name**: symbol won't be available; mark it with `publico` in the source module.
- **Wrong path**: verify relative path and `.bsk` filename.
- **Confusing alias with symbol name**: with `usar "a.bsk" como a`, call `a.funcion()`; with selective import, call `funcion()` directly.
- **Name collision in selective import**: if two modules export the same name, prefer aliases to disambiguate.
- **Moving files without updating imports**: path imports must reflect real project structure.

## Summary

| Form | Syntax | Typical use |
|---|---|---|
| Alias | `usar "a.bsk" como a` | Many exports, clear provenance |
| Selective | `usar "a.bsk" { f, C }` | Few symbols, short calls |
