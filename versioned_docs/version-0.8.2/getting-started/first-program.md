---
sidebar_position: 2
title: 'Primer programa'
description: 'Escribe, ejecuta, analiza y formatea tu primer programa BASILISCO paso a paso'
---

# Primer programa

Esta guía te lleva desde un archivo vacío hasta un programa BASILISCO ejecutado y verificado. El objetivo no es solo “imprimir algo”, sino entender el flujo real de trabajo: escribir, ejecutar, analizar y formatear.

## 0) Empieza con una sola línea (sin instalar)

En el [Playground](/playground), escribe esto y ejecútalo:

```bsk
mostrar "Hola, BASILISCO"
```

Salida esperada: `Hola, BASILISCO`. Eso ya es un programa completo: una instrucción `mostrar` con un texto entre comillas. Si el servicio está dormido, la primera ejecución puede tardar ~1 minuto.

En local es lo mismo: guarda esa línea en `hola.bsk` y ejecuta `basilisco run hola.bsk` (si aún no instalaste, sigue [Instalación](./installation.md)).

Ahora sí, convirtamos ese saludo en una función con nombre:

## 1) Crea un archivo

Crea un archivo llamado `hola.bsk`:

```bsk
funcion saludar(nombre: texto) -> texto {
  retornar "¡Hola, " + nombre + "!"
}

mostrar saludar("BASILISCO")
```

### ¿Qué hace cada parte?

| Parte | Qué significa | Detalle |
|-------|---------------|---------|
| `funcion` | Declara una función | Palabra clave del lenguaje |
| `saludar` | Nombre de la función | Identificador definido por ti |
| `nombre: texto` | Parámetro tipado | `texto` es el tipo del parámetro |
| `-> texto` | Tipo de retorno | La función devuelve un `texto` |
| `retornar` | Devuelve un valor | Termina la función con ese valor |
| `"..."` | Literal de texto | Cadena entre comillas dobles |
| `mostrar` | Imprime en salida estándar | Muestra el resultado en consola |

## 2) Ejecútalo

```bash
basilisco run hola.bsk
```

Salida esperada:

```text
¡Hola, BASILISCO!
```

También puedes usar el alias:

```bash
basilisco ejecutar hola.bsk
bsk r hola.bsk
```

## 3) Analiza sin ejecutar

`analizar` (o `check`) valida sintaxis y tipos sin correr el programa. Es útil para detectar errores rápido.

```bash
basilisco analizar hola.bsk
# o
basilisco check hola.bsk
```

Si no hay errores, el comando termina correctamente (código 0).

## 4) Formatea el código

El formateador aplica un estilo canónico basado en AST:

```bash
basilisco formatear hola.bsk
# o
basilisco fmt hola.bsk
```

Esto ayuda a mantener un estilo consistente en todo el proyecto.

## 5) Prueba una variante (tipos e inferencia)

BASILISCO soporta tipado estático con inferencia. Puedes escribir una versión más explícita:

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}

sea resultado = sumar(20, 22)
mostrar resultado
```

```bash
basilisco run suma.bsk
```

Salida:

```text
42
```

Aquí `sea resultado = ...` usa inferencia de tipo (el compilador deduce el tipo).

## Extensión de archivo (importante)

| Extensión | Estado | Qué pasa |
|-----------|--------|----------|
| `.bsk` | ✅ Canónica | Usa esta |
| `.nexo` | ⚠️ Legada | Se acepta, pero emite advertencia |
| `.nx` | ❌ No soportada | Falla (código de salida 2) |

## Errores comunes al empezar

### 1. Extensión incorrecta

```bash
basilisco run hola.nx
# Error / código de salida 2
```

Solución: renombra a `hola.bsk`.

### 2. Olvidar comillas en texto

```bsk
mostrar Hola
```

Esto falla porque `Hola` se interpreta como identificador, no como texto.

### 3. Confundir `analizar` con `run`

- `analizar`: valida, **no ejecuta**.
- `run`: ejecuta el programa.

## Flujo recomendado

```bash
# 1. Formatea
basilisco formatear hola.bsk

# 2. Analiza
basilisco analizar hola.bsk

# 3. Ejecuta
basilisco run hola.bsk
```

Este flujo te da feedback rápido y reduce errores tontos.

## Motores de ejecución (opcional, solo en local)

Por defecto BASILISCO ejecuta con la **VM (MIR)**. Puedes usar Tree-Walk como motor alternativo:

```bash
basilisco run --motor=vm hola.bsk
basilisco run --motor=arbol hola.bsk
```

- **VM/MIR**: ruta principal por defecto.
- **Tree-Walk**: fallback/interprete alternativo (útil para comparar comportamiento).


## Siguiente paso

- [Sintaxis básica](/docs/language-guide/syntax-basics)
- [Variables y tipos](/docs/language-guide/variables-types)
- [Control de flujo](/docs/language-guide/control-flow)
- [CLI y herramientas](/docs/cli-tools/)
