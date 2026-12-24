---
sidebar_position: 10
title: 'Módulos'
description: 'Dividir un programa en archivos con `usar` y `publico`, y crear proyectos con `inicializar`.'
---

# Capítulo 10: Módulos

> **Estado:** Estable (perfil v0.4)

## Objetivo

Dividir un programa en archivos con `usar` y `publico`, y crear proyectos con `inicializar`.

## Explicación

`usar "ruta.bsk" como alias` o `usar "ruta.bsk" { simbolo }`. Solo lo marcado `publico` es importable. `basilisco inicializar proyecto` crea `basilisco.toml`, `hola.bsk` y `paquetes/`; `basilisco instalar` genera `basilisco.lock`.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
# lib/mate.bsk
publico funcion sumar(a, b) { retornar a + b }

# main.bsk
usar "lib/mate.bsk" { sumar }
mostrar sumar(2, 3)
```

## Salida esperada

```
5
```

## Errores frecuentes

- Importar un símbolo no `publico`
- Ciclos de importación (detectados en compilación)

Siguiente capítulo: **Manejo de errores** (usa la navegación inferior).
