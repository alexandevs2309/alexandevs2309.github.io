---
sidebar_position: 5
title: 'Variables y tipos'
description: 'Declarar con `sea`/`var`/`const`, inferir tipos y anotarlos cuando conviene.'
---

# Capítulo 5: Variables y tipos

> **Estado:** Estable (perfil v0.4)

## Objetivo

Declarar con `sea`/`var`/`const`, inferir tipos y anotarlos cuando conviene.

## Explicación

`sea nombre = valor` infiere el tipo y permite reasignar. `var nombre: tipo = valor` hace explícito el contrato. `const` fija valores de compilación. Tipos base: `entero`, `real`, `texto`, `booleano`, `nulo`.

## Ejemplo

Guarda este código en un archivo `.bsk` y ejecútalo con `basilisco run archivo.bsk`:

```bsk
sea contador = 0
contador = contador + 1
var nombre: texto = "BASILISCO"
mostrar contador
mostrar nombre
```

## Salida esperada

```
1
BASILISCO
```

## Errores frecuentes

- Reasignar una `const`
- Anotar un tipo incompatible (`var x: entero = "hola"`)

Siguiente capítulo: **Condicionales** (usa la navegación inferior).
