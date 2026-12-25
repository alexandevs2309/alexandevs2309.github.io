---
sidebar_position: 1
title: 'Introducción'
description: 'Bienvenido a la documentación oficial de BASILISCO'
---

# Bienvenido a BASILISCO

**BASILISCO** es un lenguaje de programación open source en español, construido con Rust. Está en desarrollo activo (0.x): ya puedes escribir programas, usar la CLI y el editor, y seguir su evolución con transparencia sobre qué está estable y qué es experimental.

## Empieza en 2 minutos (sin instalar nada)

Abre el [Playground](/playground), pega esto y pulsa ejecutar:

```bsk
mostrar "Hola desde BASILISCO"
```

Salida esperada:

```text
Hola desde BASILISCO
```

Sin cuenta y sin instalar nada (si el servicio está dormido, la primera vez puede tardar ~1 minuto). ¿Quieres aprender con calma? Sigue la ruta de [Aprender](/learn/intro). ¿Prefieres instalar ya? Ve a [Instalación](./getting-started/installation.md) más abajo.

## Qué es BASILISCO

BASILISCO busca ofrecer una experiencia de programación moderna y clara en español — no solo en las palabras clave, sino también en la filosofía, los mensajes y la documentación. Por debajo hay un runtime y herramientas reales (CLI, editor y ejecución por VM); los detalles técnicos están en la referencia y en [Estado del proyecto](/status).

| Característica | Estado | Detalles |
|----------------|--------|----------|
| **Versión actual** | `0.8.1` | Publicada en crates.io y GitHub Releases |
| **Perfil de conformidad** | `v0.4` | Subconjunto acotado verificado (ADR-0015) |
| **Ejecución principal** | VM (MIR) | Por defecto; Tree-Walk como fallback (`--motor=arbol`) |
| **Backends experimentales** | Nativo / WASM | Cobertura limitada; rechazan FFI (BAS-7124) |
| **Licencia** | Apache-2.0 | Código abierto, desarrollo independiente |

## Estado honesto del proyecto

BASILISCO se encuentra en fase **0.x (desarrollo activo)**. Esto significa:

### ✅ Garantizado (Perfil v0.4)
El **perfil v0.4** define un subconjunto acotado del lenguaje con comportamiento esperado y verificado. Es la referencia de verificación, no el límite del lenguaje. Incluye:
- Sintaxis básica, variables, funciones, control de flujo
- Tipos primitivos (`entero`, `decimal`, `real`, `texto`, `logico`, `nulo`)
- Módulos e imports básicos
- CLI core (`run`, `analizar`, `formatear`, `inicializar`, `probar`, `instalar`)

### ⚠️ Experimental (Línea 0.8.x)
Funcionalidades que evolucionan con cobertura variable por área:
- Tipos avanzados: genéricos, structs, enums/ADTs, traits, `coincidir`
- Concurrencia: tareas y canales FIFO; en next, cancelación cooperativa, timeout en `recibir` y join explícito (en desarrollo)
- FFI: ABI C con escalares y texto (sin callbacks, structs C, sandbox)
- Backends nativo y WASM (rechazan FFI)
- `para cada`, `intentar`/`rescatar`, E/S de archivos, `arreglo<T,N>`
- LSP, DAP, REPL, formateador, extensión VS Code

### ❌ No certificado (Fuera de garantía)
- Cancelación/timeout de tareas (en la 0.8.1 publicada; next añade formas limitadas)
- FFI con callbacks, structs C, variadics, punteros opacos, buffers crudos, sandbox
- Servicio de registro remoto público productivo (verificado solo en aislamiento)
- Binarios macOS Intel, Windows ARM64 (no certificados)
- Paquetes Homebrew, apt, winget, scoop (planificados, no disponibles)

## Inicio rápido

```bash
# Instalar en Linux/macOS
curl -fsSL https://alexandevs2309.github.io/get-basilisco.sh | bash

# O con Cargo (requiere Rust 1.94+)
cargo install basilisco

# Verificar instalación
basilisco --version
# BASILISCO 0.8.1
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

## Arquitectura a alto nivel

```
┌─────────────────────────────────────────────────────────────┐
│                      Código BASILISCO (.bsk)                 │
└─────────────────────────┬───────────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────────┐
│  Lexer → Parser → Análisis Semántico → HIR → MIR → VM       │
│                              │           │                  │
│                         Tree-Walk   Backends experimentales │
│                         (fallback)  Nativo / WASM           │
└─────────────────────────────────────────────────────────────┘
```

- **Lexer/Parser**: Análisis léxico y sintáctico con recuperación de errores
- **HIR (High-level IR)**: Representación de alto nivel con validación semántica
- **MIR (Mid-level IR)**: CFG con verificador, optimizaciones básicas
- **VM**: Ejecutador basado en MIR con límites de paso/profundidad
- **Tree-Walk**: Intérprete directo del AST como respaldo
- **Native/WASM**: Backends experimentales de transpilación

## Próximos pasos

- [Instalación](/docs/getting-started/installation) — Métodos por plataforma
- [Primer programa](/docs/getting-started/first-program) — Tu primer `hola.bsk`
- [Guía del lenguaje](/docs/language-guide/) — Recorrido completo
- [Playground](/playground) — Experimenta en el navegador
- [Estado del proyecto](/status) — Transparencia técnica completa