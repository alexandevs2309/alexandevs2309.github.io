---
sidebar_position: 6
title: 'Modules'
description: 'Module system, imports, visibility, and organization'
---

# Modules

## Basic structure

Each `.bsk` file is a module. Modules are organized into packages with `basilisco.toml`.

```
mi_proyecto/
├── basilisco.toml
├── main.bsk              # Entry point
├── lib/
│   ├── matematicas.bsk
│   └── textos.bsk
└── paquetes/
    └── externo/
        └── util.bsk
```

## `usar` — Import modules

### Import a full module with an alias

```bsk
# main.bsk
usar "lib/matematicas.bsk" como mate
usar "lib/textos.bsk" como txt

mostrar mate.sumar(2, 3)      # => 5
mostrar txt.mayusculas("hola") # => HOLA
```

### Import specific symbols

```bsk
usar "lib/matematicas.bsk" { sumar, restar, PI }

mostrar sumar(10, 5)  # => 15
mostrar PI            # => 3.14159
```

### Import everything (wildcard) — Experimental

```bsk
usar "lib/matematicas.bsk" *

mostrar sumar(1, 2)
mostrar PI
```

## `publico` — Visibility

By default, everything is **private** to the module. `publico` exposes symbols.

```bsk
# lib/matematicas.bsk

publico const PI = 3.14159265359

publico funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}

# Private (not exported)
funcion _interno() {
  # ...
}
```

### Re-export

```bsk
# lib/preludio.bsk
publico usar "matematicas.bsk" { sumar, restar, PI }
publico usar "textos.bsk" { mayusculas, minusculas }

# User only imports the prelude
usar "lib/preludio.bsk" como prel
prel.sumar(1, 2)
```

## Import paths

| Path | Meaning |
|------|---------|
| `"./archivo.bsk"` | Relative to the current file |
| `"archivo.bsk"` | Relative to the package directory |
| `"paquete/modulo.bsk"` | From `paquetes/` or dependencies |
| `"@nombre/modulo.bsk"` | External dependency (registry) |

## `basilisco.toml` — Package manifest

```toml
[paquete]
nombre = "mi_proyecto"
version = "1.0.0"
descripcion = "Mi proyecto BASILISCO"
autores = ["Tu Nombre <tu@email.com>"]
licencia = "Apache-2.0"
repositorio = "https://github.com/usuario/mi_proyecto"
palabras_clave = ["ejemplo", "demo"]
categorias = ["utilidades"]

[dependencias]
# Local dependencies (relative paths)
utils = { ruta = "../utils" }

# Remote registry dependencies
# http = { version = "^1.0", registro = "oficial" }

[perfil]
# Target conformance profile
objetivo = "v0.4"

[motor]
# Preferred engine: "vm" | "arbol" | "nativo" | "wasm"
preferido = "vm"
```

## `basilisco.lock` — Lockfile

Generated automatically by `basilisco instalar`. It contains:
- Resolved versions of all dependencies
- Integrity hashes (SHA-256)
- Full dependency tree

```bash
basilisco instalar    # Generates/updates basilisco.lock
basilisco paquetes    # Lists locked dependencies
```

## Import cycles

BASILISCO **detects and rejects** import cycles at compile time.

```bsk
# a.bsk
usar "b.bsk" como b

# b.bsk
usar "a.bsk" como a
# Error: Ciclo de importación detectado: a.bsk -> b.bsk -> a.bsk
```

## Best practices

1. **One file = one module** — High cohesion
2. **Explicit `publico`** — Clear and documented API
3. **Prelude** — Re-export the public API in `lib/preludio.bsk`
4. **Descriptive names** — `matematicas.bsk`, not `m.bsk`
5. **Avoid deep relative imports** — Use package structure
6. **Lockfile in version control** — Keep `basilisco.lock` in git

## Current status

| Feature | Status | Notes |
|---------|--------|-------|
| `usar` with alias | ✅ Stable | v0.4 profile |
| Selective `usar` | ✅ Stable | v0.4 profile |
| `publico` | ✅ Stable | v0.4 profile |
| `basilisco.toml` | ✅ Stable | v0.4 profile |
| `basilisco.lock` | ✅ Stable | v0.4 profile |
| `usar *` (wildcard) | ⚠️ Experimental | 0.8.x |
| Remote registry dependencies | ⚠️ Experimental | 0.8.x |
| Re-export | ✅ Stable | v0.4 profile |
