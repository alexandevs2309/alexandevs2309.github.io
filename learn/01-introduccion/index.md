---
sidebar_position: 1
title: 'Introducción'
description: 'Entender qué es BASILISCO, su estado real (0.8.1, línea 0.x) y su arquitectura (VM + Tree-Walk).'
---

# Capítulo 1: Introducción

> **Estado:** Estable (perfil v0.4) + experimental (0.8.x)

## Objetivo

Entender qué es BASILISCO, su estado real (0.8.1, línea 0.x) y su arquitectura (VM + Tree-Walk).

## Explicación

BASILISCO es un lenguaje de programación en español, de código abierto (Apache-2.0), implementado en Rust. La ejecución normal usa la VM (MIR) y el Tree-Walk actúa como respaldo. El perfil v0.4 garantiza un subconjunto acotado; el resto de la línea 0.8.x es experimental.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
mostrar "Hola desde BASILISCO"
```

## Salida esperada

```
Hola desde BASILISCO
```

## Errores frecuentes

- Confundir “experimental” con “inexistente”: significa cobertura variable, no ausencia total
- Buscar el crate `nexo` en crates.io: el crate oficial es `basilisco`

Siguiente capítulo: **Instalación** (usa la navegación inferior).
