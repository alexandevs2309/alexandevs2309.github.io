---
sidebar_position: 1
title: 'Introducción'
description: 'Bienvenido a la documentación oficial de BASILISCO'
---

# Bienvenido a BASILISCO

**BASILISCO** es un lenguaje de programación open source en español, construido con Rust. Está en desarrollo activo (0.x): ya puedes escribir programas, usar la CLI y el editor, y seguir su evolución con transparencia sobre qué está estable y qué es experimental.

## Cómo está organizada esta documentación

- **Guías** (primeros pasos / guía del lenguaje): para aprender paso a paso.
- **Referencia** (sintaxis, tipos, stdlib, módulos, ejecución, concurrencia, FFI, CLI, configuración): contrato y detalles por tema.
- **Solución de problemas**: errores frecuentes y diagnósticos.

Cuando una guía y una referencia toquen el mismo tema, la **referencia** es la fuente canónica del comportamiento/API.

## Empieza en 2 minutos (sin instalar nada)

Abre el [Playground](/playground), pega esto y pulsa ejecutar:

```bsk
mostrar "Hola desde BASILISCO"
```

Salida esperada:

```text
Hola desde BASILISCO
```

Sin cuenta y sin instalar nada (si el servicio está dormido, la primera vez puede tardar ~1 minuto). ¿Quieres aprender con calma? Sigue la ruta de [Aprender](/learn/intro). ¿Prefieres instalar ya? Ve a [Instalación](./getting-started/installation.md).

## Qué es BASILISCO

| Característica | Estado | Detalles |
|----------------|--------|----------|
| **Versión actual** | `0.8.2` | Publicada en crates.io y GitHub Releases |
| **Perfil de conformidad** | `v0.4` | Subconjunto acotado verificado (ADR-0015) |
| **Ejecución principal** | VM (MIR) | Por defecto; Tree-Walk como fallback (`--motor=arbol`) |
| **Backends experimentales** | Nativo / WASM | Cobertura limitada; rechazan FFI (BAS-7124) |
| **Licencia** | Apache-2.0 | Código abierto |

## Estado honesto del proyecto

BASILISCO se encuentra en fase **0.x (desarrollo activo)**.

### ✅ Perfil v0.4 (subconjunto garantizado)
- Sintaxis básica, variables, funciones, control de flujo
- Tipos primitivos (`entero`, `decimal`, `real`, `texto`, `logico`, `nulo`)
- Módulos e imports básicos
- CLI core (`run`, `analizar`, `formatear`, `inicializar`, `probar`, `instalar`)

### ⚠️ Experimental (línea 0.8.x)
Funcionalidades implementadas pero con cobertura/garantía limitada por área:
- Tipos avanzados: genéricos, structs, enums/ADTs, traits, `coincidir`
- Concurrencia: tareas y canales FIFO; cancelación cooperativa, `recibir` con timeout, `esperar_todas_tareas`
- FFI: ABI C con escalares y texto (sin callbacks/structs C/sandbox)
- Backends nativo y WASM (rechazan FFI/concurrencia)
- `para cada`, `intentar`/`rescatar`, E/S de archivos, `arreglo<T,N>`
- LSP, DAP, REPL, formateador, extensión VS Code

### ❌ No certificado / fuera de garantía
- FFI con callbacks, structs C, variadics, punteros opacos, buffers crudos, sandbox
- Cancelación forzosa de tareas, timeout en `esperar_tarea`, `select`
- Servicio de registro remoto público productivo (verificado en aislamiento)
- Binarios/canales no certificados o no disponibles (ver [Estado](/status))

## Inicio rápido

```bash
# Instalar en Linux/macOS
curl -fsSL https://basilisco.lat/get-basilisco.sh | bash

# O con Cargo (requiere Rust 1.94+)
cargo install basilisco

# Verificar instalación
basilisco --version
# BASILISCO 0.8.2
```

```bsk
# hola.bsk
funcion saludar(nombre: texto) -> texto {
  retornar "¡Hola, " + nombre + "!"
}
mostrar saludar("BASILISCO")
```

```bash
basilisco run hola.bsk
# ¡Hola, BASILISCO!
```
