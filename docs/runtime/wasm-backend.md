---
sidebar_position: 5
title: 'Backend WASM'
description: 'Backend WebAssembly experimental de BASILISCO 0.8.1: target wasm32-unknown-unknown, limitaciones y estado real'
---

# Backend WASM

> **Estado:** Experimental (0.8.x)

El backend WASM compila a **`wasm32-unknown-unknown`** con cobertura limitada. Es una capacidad experimental para pruebas controladas.

## Qué significa (y qué no significa)

- **Sí significa:** el toolchain puede generar/soportar un flujo WASM experimental para un subconjunto limitado.
- **No significa:** ejecución garantizada en navegador ni paridad completa con VM.
- **No implica playground en vivo:** la documentación indica que el playground en vivo requiere un runtime desplegado que hoy no está publicado.

## Uso y diagnóstico

Para comprobar el estado del entorno y del target WASM:

```bash
# terminal
basilisco doctor
```

`doctor` reporta información del entorno, incluyendo el target WASM cuando corresponde.

> **Nota:** la interfaz CLI específica para emitir WASM puede variar según el flujo de toolchain/version. Confirma con `basilisco --help` y `basilisco build --help` en tu instalación.

## Limitaciones importantes

- **Experimental:** fuera del núcleo estable v0.4.
- **Cobertura limitada:** no toda la semántica/librería disponible en VM/Tree-Walk está soportada.
- **FFI rechazado:** no disponible en WASM (BAS-7124).
- **Sin promesa de navegador:** no se debe asumir integración browser/runtime web lista para producción.
- **Paridad parcial:** espera diferencias o rechazos frente a VM.

## Ejemplo de flujo de comprobación

```bash
# terminal
basilisco doctor
basilisco analizar prog.bsk
basilisco run --motor=vm prog.bsk
```

Este flujo ayuda a separar problemas de entorno, análisis y ejecución.

## Errores comunes

- **Asumir que WASM = web lista:** el backend WASM no implica automáticamente un runtime web desplegado.
- **Usar FFI:** rechazado por BAS-7124.
- **Probar un programa demasiado complejo:** empieza por casos pequeños del subconjunto soportado.
- **No revisar el entorno:** si falta soporte de target/herramientas, `doctor` es el primer paso.

## Notas prácticas

- Trata WASM como objetivo experimental.
- Si necesitas ejecución confiable hoy, usa la VM.
- Documenta el comando exacto y la salida cuando encuentres una limitación del backend.
