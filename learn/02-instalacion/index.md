---
sidebar_position: 2
title: 'Instalación'
description: 'Instalar BASILISCO 0.8.1 en Linux, macOS o Windows y verificarlo con `doctor`.'
---

# Capítulo 2: Instalación

> **¿Solo quieres probar?** Sáltate este capítulo: el [Playground](/playground) ejecuta código real sin instalar nada. Vuelve aquí cuando quieras BASILISCO en tu máquina.

> **Estado:** Disponible: .deb/.tar.gz Linux (certificado), CI builds macOS ARM64/Windows x64, cargo, fuente

## Objetivo

Instalar BASILISCO 0.8.1 en Linux, macOS o Windows y verificarlo con `doctor`.

## Explicación

En Linux x86_64 hay paquetes `.deb` (certificados) y `.tar.gz`. En macOS Apple Silicon y Windows x64 hay builds de CI sin firmar (202). Con Rust 1.94+: `cargo install basilisco`. Métodos planificados (Homebrew, apt, winget, Scoop) aún no están disponibles — no los uses todavía.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
# archivo: verificar.bsk
mostrar "instalado"
```

## Salida esperada

```
instalado
```

## Errores frecuentes

- En macOS/Windows el binario sin firmar puede ser bloqueado por el sistema: permite la ejecución manualmente
- Usar gestores “próximamente” como si existieran

Siguiente capítulo: **Primer programa** (usa la navegación inferior).
