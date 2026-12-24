---
sidebar_position: 4
title: 'Sintaxis básica'
description: 'Dominar palabras clave, identificadores, comentarios y literales.'
---

# Capítulo 4: Sintaxis básica

> **Estado:** Estable (perfil v0.4)

## Objetivo

Dominar palabras clave, identificadores, comentarios y literales.

## Explicación

Las sentencias no requieren punto y coma. Los comentarios usan `#`. Los literales reales son decimales exactos: `0.1 + 0.2` vale `0.3`.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
# Esto es un comentario
sea precio = 0.1 + 0.2
mostrar precio
```

## Salida esperada

```
0.3
```

## Errores frecuentes

- Usar una palabra clave (`funcion`, `sea`…) como nombre de variable
- Esperar comportamiento binario de coma flotante en los reales

Siguiente capítulo: **Variables y tipos** (usa la navegación inferior).
