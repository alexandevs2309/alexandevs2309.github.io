---
sidebar_position: 1
title: 'Introducción'
description: 'Tu primer programa BASILISCO: escribir una línea, ejecutarla y ver la salida'
---

# Capítulo 1: Introducción

## Objetivo

Escribir tu primer programa y verlo funcionando — aquí mismo o en el [Playground](/playground), sin instalar nada.

## Hazlo tú

Pega esto en el Playground (o guárdalo como `hola.bsk` y ejecútalo con `basilisco run hola.bsk`):

```bsk
mostrar "Hola desde BASILISCO"
```

Salida esperada:

```text
Hola desde BASILISCO
```

## ¿Qué acabas de hacer?

- `mostrar` imprime un valor en la consola.
- `"Hola desde BASILISCO"` es un **texto**: va entre comillas dobles.
- Un programa BASILISCO es simplemente un archivo `.bsk` con instrucciones como esta, una tras otra.

Eso es todo por ahora: ya escribiste y ejecutaste un programa real.

## Y el resto del lenguaje (en una línea)

BASILISCO es un lenguaje open source escrito en español, en desarrollo activo (0.8.1): hay una parte estable y bien probada (perfil v0.4) y partes experimentales que iremos marcando cuando aparezcan. No necesitas saber cómo funciona por dentro para programar; si te pica la curiosidad, está en [Estado del proyecto](/status).

## Errores frecuentes

- Olvidar las comillas: `mostrar Hola` falla porque `Hola` sin comillas es un nombre, no un texto.
- "Experimental" no significa "inexistente": significa cobertura variable; te lo avisaremos en cada capítulo donde aplique.

Siguiente capítulo: **Instalación** — puedes saltarlo y seguir con el [Primer programa](/learn/primer-programa/) en el Playground; vuelve aquí cuando quieras instalar la herramienta en tu máquina.
