---
sidebar_position: 6
title: 'Matriz de soporte por backend'
description: 'Matriz práctica de soporte por feature en VM, Tree-Walk, nativo y WASM (BASILISCO 0.8.2)'
---

# Matriz de soporte por backend

> Resumen práctico para 0.8.2. Cuando una celda dice "no soportado", el runtime/backend rechaza la capacidad o no la ofrece. Ante duda, la fuente de verdad es el repo `alexandevs2309/nexo` y los tests de la versión.

## Motores / backends

| Backend | Rol | Estado |
|---|---|---|
| **VM (MIR)** | Motor por defecto (`--motor=vm`) | Estable para el perfil soportado; vía principal de ejecución. |
| **Tree-Walk** | Fallback (`--motor=arbol`) | Soportado; paridad buscada con VM en subconjunto soportado. |
| **Nativo** | Backend experimental | Cobertura limitada. |
| **WASM** | Backend experimental | Cobertura limitada; no ofrece FS/red/fecha del host. |

## Matriz por feature

| Feature | VM | Tree-Walk | Nativo | WASM |
|---|---:|---:|---:|---:|
| Núcleo del lenguaje (perfil v0.4: lexer/parser/semántica, control de flujo, funciones, tipos base) | Sí | Sí | Parcial (experimental) | Parcial (experimental) |
| Genéricos / structs / enums-ADTs / traits / `coincidir` (subconjunto 0.8.x) | Sí (subconjunto) | Sí (subconjunto) | Limitado/no garantizado | Limitado/no garantizado |
| Concurrencia (`iniciar_tarea`, canales, `cancelar_tarea`, `recibir` con timeout, `esperar_todas_tareas`) | Sí | Sí | No soportado | No soportado |
| FFI C (`cargar_ffi`/`llamar_ffi`/`descargar_ffi`) | Sí (subconjunto) | Sí (subconjunto) | No (BAS-7124) | No (BAS-7124) |
| Archivos (handles/ruta) | Sí | Sí | Depende/limitado | No (`NoSoportado`) |
| HTTP/servidor/red | Sí (prototipo) | Sí (prototipo) | Depende/limitado | No/limitado |
| Fecha/hora (`ahora`, `fecha_actual`, `formatear_fecha`) | Sí | Sí | Depende | No (`NoSoportado`) |
| JSON (`json_*`) | Sí | Sí | Sí (si runtime lo incluye) | Sí (si runtime lo incluye) |

## Notas

- **FFI**: solo ABI C, escalares/texto en la frontera; sin callbacks/structs C/variádicas/sandbox. Nativo/WASM rechazan FFI.
- **Concurrencia**: cooperativa (cancelación por marca), sin `select`, sin timeout en `esperar_tarea`.
- **WASM**: cuando una capacidad no existe, el builtin devuelve error `NoSoportado` (p. ej. FS/fecha).
- **Nativo/WASM**: se consideran experimentales en 0.8.x; no asumir paridad total con VM.

## Ver también

- [Ejecución](./index.md)
- [Concurrencia](../concurrency/index.md)
- [FFI](../ffi/index.md)
