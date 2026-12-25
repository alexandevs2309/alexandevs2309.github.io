---
sidebar_position: 2
title: 'First program'
description: 'Write, run, analyze, and format your first BASILISCO program step by step'
---

# First program

This guide takes you from an empty file to a running, verified BASILISCO program. The goal is not just to "print something", but to understand the real workflow: write, run, analyze, and format.

## 0) Start with a single line (no installation)

In the [Playground](/playground), write this and run it:

```bsk
mostrar "Hola, BASILISCO"
```

Expected output: `Hola, BASILISCO`. That is already a complete program: a `mostrar` instruction with a text in quotes. If the service is asleep, the first run may take ~1 minute.

Locally it is the same: save that line as `hola.bsk` and run `basilisco run hola.bsk` (if you have not installed yet, see [Installation](./installation.md)).

Now let us turn that greeting into a named function:

## 1) Create a file

Create a file named `hola.bsk`:

```bsk
funcion saludar(nombre: texto) -> texto {
  retornar "¡Hola, " + nombre + "!"
}

mostrar saludar("BASILISCO")
```

### What does each part do?

| Part | Meaning | Detail |
|------|---------|--------|
| `funcion` | Declares a function | Language keyword |
| `saludar` | Function name | Identifier you define |
| `nombre: texto` | Typed parameter | `texto` is the parameter type |
| `-> texto` | Return type | The function returns a `texto` |
| `retornar` | Returns a value | Ends the function with that value |
| `"..."` | Text literal | String in double quotes |
| `mostrar` | Prints to standard output | Shows the result in the console |

## 2) Run it

```bash
basilisco run hola.bsk
```

Expected output:

```text
¡Hola, BASILISCO!
```

You can also use the alias:

```bash
basilisco ejecutar hola.bsk
bsk r hola.bsk
```

## 3) Analyze without running

`analizar` (or `check`) validates syntax and types without executing the program. Useful to catch errors quickly.

```bash
basilisco analizar hola.bsk
# or
basilisco check hola.bsk
```

If there are no errors, the command exits successfully (code 0).

## 4) Format the code

The formatter applies canonical AST-based style:

```bash
basilisco formatear hola.bsk
# or
basilisco fmt hola.bsk
```

This helps keep a consistent style across the project.

## 5) Try a variant (types and inference)

BASILISCO supports static typing with inference. You can write a more explicit version:

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}

sea resultado = sumar(20, 22)
mostrar resultado
```

```bash
basilisco run suma.bsk
```

Output:

```text
42
```

Here `sea resultado = ...` uses type inference (the compiler deduces the type).

## File extension (important)

| Extension | Status | What happens |
|-----------|--------|--------------|
| `.bsk` | ✅ Canonical | Use this one |
| `.nexo` | ⚠️ Legacy | Accepted, but emits a warning |
| `.nx` | ❌ Not supported | Fails (exit code 2) |

## Common beginner mistakes

### 1. Wrong extension

```bash
basilisco run hola.nx
# Error / exit code 2
```

Fix: rename to `hola.bsk`.

### 2. Missing quotes for text

```bsk
mostrar Hola
```

This fails because `Hola` is interpreted as an identifier, not text.

### 3. Confusing `analizar` with `run`

- `analizar`: validates, **does not execute**.
- `run`: executes the program.

## Recommended flow

```bash
# 1. Format
basilisco formatear hola.bsk

# 2. Analyze
basilisco analizar hola.bsk

# 3. Run
basilisco run hola.bsk
```

This gives you fast feedback and reduces silly mistakes.

## Execution engines (optional, local only)

By default BASILISCO runs with the **VM (MIR)**. You can use Tree-Walk as an alternative engine:

```bash
basilisco run --motor=vm hola.bsk
basilisco run --motor=arbol hola.bsk
```

- **VM/MIR**: default main path.
- **Tree-Walk**: fallback/alternative interpreter (useful to compare behavior).


## Next step

- [Basic syntax](/docs/language-guide/syntax-basics)
- [Variables and types](/docs/language-guide/variables-types)
- [Control flow](/docs/language-guide/control-flow)
- [CLI & tools](/docs/cli-tools/)
