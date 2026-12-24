---
sidebar_position: 4
title: 'Backend nativo'
description: 'Backend nativo experimental de BASILISCO 0.8.1: build/compilar, cobertura limitada, rechazo de FFI (BAS-7124) y uso práctico'
---

# Backend nativo

> **Estado:** Experimental (0.8.x)

El backend nativo compila programas BASILISCO a un binario nativo. En 0.8.1 tiene **cobertura limitada** y no debe asumirse como equivalente completo a la VM/Tree-Walk.

## Qué hace

A través de los comandos `build` / `compilar`, BASILISCO genera un binario nativo (flujo basado en transpilación/compilación según el toolchain). Es una capacidad experimental orientada a pruebas y evaluación.

## Cómo usarlo

```bash
# terminal
basilisco build prog.bsk
```

Según la documentación existente, también se menciona el alias/comando `compilar`.

```bash
# terminal
basilisco compilar prog.bsk
```

> **Consejo:** confirma las opciones exactas soportadas por tu versión con `basilisco build --help`.

## Requisitos y diagnóstico

El backend nativo puede depender de herramientas del sistema (por ejemplo compilador C/rustc según el entorno y el flujo de build). Usa:

```bash
# terminal
basilisco doctor
```

`doctor` reporta información útil del entorno (incluyendo `rustc` y `cc` cuando aplica).

## Limitaciones importantes

- **Experimental:** no es parte del núcleo estable v0.4.
- **Cobertura limitada:** no todas las características soportadas por VM/Tree-Walk están disponibles.
- **FFI rechazado:** los programas que usan FFI son rechazados explícitamente (BAS-7124).
- **Paridad parcial:** no asumas el mismo comportamiento que VM/Tree-Walk fuera de los casos soportados.

## Ejemplo

```bsk
mostrar "Hola desde BASILISCO"
```

```bash
# terminal
basilisco build hola.bsk
```

El artefacto generado y la forma de ejecutarlo pueden depender de la plataforma/versión; verifica la salida del comando en tu entorno.

## Errores comunes

- **Usar FFI en un build nativo:** falla/rechazo por BAS-7124.
- **Falta de toolchain del sistema:** si el entorno no tiene dependencias necesarias, `doctor` ayuda a detectarlo.
- **Esperar soporte completo del lenguaje:** el backend nativo no cubre todo el lenguaje/stdlib.
- **No validar antes con VM:** si falla en nativo, prueba primero en VM para distinguir limitación de backend vs bug del programa.

## Notas prácticas

- Valida primero con `basilisco run --motor=vm prog.bsk`.
- Usa `basilisco analizar prog.bsk` para detectar problemas estáticos.
- Mantén los casos de prueba para nativo pequeños y específicos.
- Si necesitas FFI, usa VM o Tree-Walk.
