---
sidebar_position: 2
title: 'Comandos CLI'
description: 'Referencia completa de comandos, alias, códigos de salida y ejemplos reales del CLI de BASILISCO'
---

# Comandos CLI

> **Estado:** Estable (núcleo v0.4) · ampliado en 0.8.x

El binario `basilisco` (alias `bsk`) es la entrada principal al toolchain. Incluye ejecución, análisis, formateo, gestión de proyectos/paquetes, diagnóstico, LSP, DAP y REPL.

## Uso general

```bash
basilisco <comando> [opciones] [archivo]
bsk <comando> [opciones] [archivo]
```

Para ver ayuda integrada:

```bash
basilisco --help
basilisco <comando> --help
```

## Códigos de salida

| Código | Significado | Cuándo aparece |
|--------|-------------|----------------|
| `0` | OK | Ejecución/análisis correcto |
| `1` | Error de ejecución/sintaxis | El programa falla o tiene errores |
| `2` | Uso / extensión inválida | Argumentos incorrectos o extensión no soportada (ej. `.nx`) |
| `3` | Manifiesto/dependencias | Problemas con `basilisco.toml`, lockfile o paquetes |
| `4` | Interno (reservado) | Error interno del toolchain |

## Extensiones de archivo

| Extensión | Estado | Comportamiento |
|-----------|--------|----------------|
| `.bsk` | Canónica | Recomendada |
| `.nexo` | Legada | Aceptada con advertencia en stderr |
| `.nx` | No soportada | Rechazada (código de salida 2) |

## Ejecutar y analizar

### `run` / `ejecutar` / `r`

Ejecuta un archivo `.bsk` (o el punto de entrada del proyecto si no pasas archivo).

```bash
basilisco run hola.bsk
basilisco ejecutar hola.bsk
bsk r hola.bsk

# ejecutar directo
bsk hola.bsk

# ejecutar el proyecto actual (lee basilisco.toml)
basilisco run
```

Opciones útiles:

```bash
# Elegir motor de ejecución
basilisco run --motor=vm hola.bsk      # VM/MIR (por defecto)
basilisco run --motor=arbol hola.bsk   # Tree-Walk (fallback)
```

### `analizar` / `check`

Valida sintaxis y tipos sin ejecutar el programa.

```bash
basilisco analizar hola.bsk
basilisco check hola.bsk
```

Úsalo antes de ejecutar cuando quieras feedback rápido, o en CI.

### `formatear` / `fmt`

Aplica formato canónico basado en AST.

```bash
basilisco formatear hola.bsk
basilisco fmt hola.bsk
```

## Proyectos y dependencias

### `inicializar` / `init`

Inicializa un proyecto BASILISCO en una ruta (por defecto, el directorio actual).

```bash
basilisco init
basilisco inicializar ./mi-proyecto
```

### `nuevo` / `new`

Crea un archivo inicial o un proyecto con plantilla.

```bash
# Crear un archivo .bsk inicial
basilisco nuevo hola.bsk

# Crear proyecto con plantilla
basilisco nuevo proyecto mi-app --plantilla=consola
# plantillas: consola | inventario | tareas
```

### `instalar` / `install`

Instala dependencias declaradas en el manifiesto del proyecto.

```bash
basilisco instalar
basilisco install ./mi-proyecto
```

Genera/actualiza `basilisco.lock`.

### `add` / `agregar` y `update` / `actualizar`

Gestiona dependencias del proyecto.

```bash
basilisco add <paquete> [versión] [--ruta=<ruta-local>]
basilisco update
basilisco update ./mi-proyecto
```

### `remove`

Elimina una dependencia del proyecto.

```bash
basilisco remove <dependencia>
```

### `build`

Compila un archivo a binario nativo (genera Rust y compila con `rustc`).

```bash
basilisco build hola.bsk

# o construye la entrada del proyecto actual
basilisco build
```

> Nota: `build` usa el backend nativo (Rust). Necesitas `rustc` disponible en el sistema.

### `probar` / `test`

Ejecuta pruebas.

```bash
basilisco probar
basilisco probar ./tests
```

## Paquetes y registro

### `publish` / `publicar`

Publica un paquete (flujo de registro).

```bash
basilisco publish
```

### `search` / `info`

```bash
basilisco search <texto>
basilisco info <paquete>
```

### `registry`

Administra registros configurados.

```bash
basilisco registry add <alias> <registry-id> <url>
basilisco registry list
basilisco registry remove <alias>
basilisco registry set-default <alias>
basilisco registry enable <alias>
basilisco registry disable <alias>
basilisco registry info <alias>
```

### `instalar-remoto`

Instala un artefacto remoto desde metadata + URL.

```bash
basilisco instalar-remoto <metadata-url> <artifact-url> <destino>
```

### `login` / `logout` / `whoami`

```bash
basilisco login
basilisco whoami
basilisco logout
```

> **Nota:** el registro remoto público en producción está marcado como no certificado/verificado solo en aislamiento. Revisa el estado real antes de asumir disponibilidad productiva.

## Diagnóstico y mantenimiento

### `doctor`

Muestra diagnóstico del entorno (versión, rustc, cc, node, target wasm, etc.).

```bash
basilisco doctor
```

Úsalo cuando algo falla al instalar, compilar o ejecutar.

### `self-update`

Actualiza el binario (verifica firma Ed25519 y SHA-256, con protección anti-downgrade).

```bash
basilisco self-update
```

## Herramientas de desarrollo

### `lsp`

Inicia el servidor LSP por stdio (para editores).

```bash
basilisco lsp
```

### `dap`

Inicia el adaptador de depuración (DAP) por stdio.

```bash
basilisco dap
```

### `depurar` / `debug`

Ejecuta el flujo de depuración sobre un archivo.

```bash
basilisco depurar app.bsk
basilisco depurar app.bsk --punto-funcion=main
```

### `repl`

Abre el REPL interactivo (experimental).

```bash
basilisco repl
```

### `doc` / `docs`

Genera documentación del proyecto.

```bash
basilisco doc
basilisco doc ./mi-proyecto
```

### `demo`

Ejecuta una demo del toolchain.

```bash
basilisco demo
```

## Ejemplos prácticos

```bash
# Flujo típico
basilisco init mi-proyecto
cd mi-proyecto
basilisco run
basilisco analizar hola.bsk
basilisco formatear hola.bsk
basilisco probar

# Diagnóstico
basilisco --version
basilisco doctor

# Editor / tooling
basilisco lsp
basilisco dap
```

## Notas importantes

- Algunos comandos están más maduros que otros; el núcleo (`run`, `analizar/check`, `formatear/fmt`, `init/inicializar`, `probar/test`, `instalar/install`) es el más estable.
- Si un comando no se comporta como esperas, confirma con `basilisco <comando> --help` en tu versión instalada.
- El contrato estable de la línea 0.8.x prioriza el núcleo; capacidades avanzadas pueden variar por motor/área.
