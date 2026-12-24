---
sidebar_position: 2
title: 'Input/Output'
description: 'I/O in BASILISCO 0.8.1: mostrar, console input, and file functions available in the prototype'
---

# Input/Output

> **Status:** `mostrar` is part of the usable core. Console input and the file API are available as prototype/experimental in 0.8.x.

## Console output

```bsk
mostrar "Hello, BASILISCO"
mostrar 0.1 + 0.2
mostrar "Result: " + texto(42)
```

- `mostrar` prints a textual representation to the console.
- Use `texto(value)` when composing messages.

## Console input (prototype)

The prototype exposes input functions:

| Function | Usage | Description |
|----------|-------|-------------|
| `leer()` | `sea s = leer()` | Reads input (text). |
| `leer_entero()` | `sea n = leer_entero()` | Reads an integer. |
| `leer_decimal()` / `leer_real()` | `sea x = leer_real()` | Reads a real/decimal number. |

> Note: validate exact behavior in your version; interactive input depends on the runtime environment.

## Files: prototype API

Real names available in 0.8.1 (prototype):

| Function | Typical usage | Notes |
|----------|---------------|-------|
| `abrir(path, mode)` | `var f = abrir("a.txt", "escribir")` | Documented modes: `"escribir"`, `"leer"`. |
| `escribir_linea(file, text)` | `escribir_linea(f, "hello")` | Writes a line. |
| `leer_linea(file)` | `sea l = leer_linea(f)` | Reads a line. |
| `leer_todo(file)` | `sea t = leer_todo(f)` | Reads full content. |
| `escribir(file, text)` | `escribir(f, "hello")` | Writes text. |
| `cerrar(file)` | `cerrar(f)` | Closes the handle. |
| `fin_de_archivo(file)` | `fin_de_archivo(f)` | EOF indicator. |
| `existe_archivo(path)` | `existe_archivo("a.txt")` | Checks existence. |
| `leer_archivo(path)` | `leer_archivo("a.txt")` | Direct read by path (shortcut). |
| `escribir_archivo(path, text)` | `escribir_archivo("a.txt", "x")` | Direct write by path (shortcut). |

> **Important:** this API is experimental. Confirm edge cases (EOF, missing paths, permissions) with small tests on your installed version.

## Example: write and read by handle

```bsk
var f = abrir("report.txt", "escribir")
escribir_linea(f, "Weekly summary")
cerrar(f)

var g = abrir("report.txt", "leer")
mostrar leer_linea(g)
cerrar(g)
```

## Example: path shortcuts

```bsk
escribir_archivo("note.txt", "hello")
si existe_archivo("note.txt") {
  mostrar leer_archivo("note.txt")
}
```

## Limitations

- **Experimental:** may change in 0.8.x.
- **Not part of the stable v0.4 profile:** treat as a prototype extension.
- **Error/EOF behavior:** validate edge behavior on your installed version.
- **No advanced API documented:** do not assume seek, binary mode, directory ops, or locks.

## Common mistakes

- Using the wrong mode (`"read"/"write"` instead of `"leer"/"escribir"`).
- Forgetting `cerrar`.
- Assuming `leer_linea` behaves the same on every EOF case without testing.
- Confusing path functions (`leer_archivo`) with handle functions (`leer_linea`).

## Practical notes

```bash
basilisco analizar io.bsk
basilisco run io.bsk
```
