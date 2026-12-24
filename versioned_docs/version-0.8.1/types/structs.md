---
sidebar_position: 5
title: 'Structs'
description: 'Tipos registro con campos tipados'
---

# Structs

> **Estado:** Experimental (0.8.x)

Los structs agrupan campos con nombre y tipo. Forman parte de la línea 0.8.x con cobertura variable.

## Conceptos clave

- Declaración con campos tipados
- Instanciación con valores por campo
- Acceso con `objeto.campo`

## Ejemplo

```bsk
tipo Punto = { x: entero, y: entero }
sea p = Punto { x: 1, y: 2 }
mostrar p.x   # 1
```
