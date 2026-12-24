---
sidebar_position: 2
title: 'Imports'
description: 'Sintaxis y semántica de usar en BASILISCO 0.8.1: alias de módulo, importación selectiva y visibilidad público'
---

# Imports

> **Estado:** Estable (perfil v0.4)

La instrucción `usar` importa un módulo `.bsk` para reutilizar sus definiciones. BASILISCO 0.8.1 soporta dos formas estables: importar el módulo completo con un **alias**, o importar **símbolos concretos** entre llaves.

## Conceptos clave

- **Alias**: `usar "ruta.bsk" como alias` expone el módulo bajo un nombre local.
- **Selectivo**: `usar "ruta.bsk" { nombre1, nombre2 }` trae símbolos públicos nombrados.
- **Visibilidad**: solo los símbolos marcados como `publico` en el módulo origen son importables.
- **Rutas**: la importación referencia la ruta del archivo módulo (por ejemplo relativa al archivo actual o al proyecto, según la estructura del código).

## Forma 1: alias de módulo

Usa un alias cuando quieres dejar claro de qué módulo proviene cada símbolo o cuando importas varias cosas de un mismo módulo.

```bsk
usar "lib/mate.bsk" como mate

mostrar mate.sumar(2, 3)
mostrar mate.restar(10, 4)
```

Características:

- El alias es el nombre por el que accedes a la API pública del módulo.
- Ayuda a evitar colisiones cuando dos módulos exportan nombres iguales.
- Hace la procedencia explícita en el punto de uso (`mate.sumar`).

### Cuándo preferir alias

- El módulo exporta muchos símbolos.
- Quieres legibilidad en llamadas (`http.get`, `json.parse`, etc. como patrón general).
- Hay riesgo de choque de nombres con definiciones locales.

## Forma 2: importación selectiva

Usa selección cuando solo necesitas unos pocos nombres y quieres llamadas cortas.

```bsk
usar "lib/mate.bsk" { sumar, restar }

mostrar sumar(2, 3)
mostrar restar(10, 4)
```

Características:

- Solo los nombres listados entre llaves quedan disponibles en el ámbito actual.
- Los nombres deben estar marcados como `publico` en el módulo origen.
- Reduce ruido cuando la dependencia es pequeña y obvia.

### Cuándo preferir selección

- Solo usas 1–3 símbolos.
- El nombre es suficientemente descriptivo sin prefijo.
- Quieres mantener el código local compacto.

## Visibilidad y `publico`

La importación respeta la frontera del módulo:

```bsk
# util.bsk
publico funcion visible() {
  retornar "ok"
}

funcion oculta() {
  retornar "secreto"
}
```

```bsk
# app.bsk
usar "util.bsk" { visible }
mostrar visible()
```

`visible` puede importarse porque es `publico`. `oculta` no forma parte de la API del módulo y no debe ser consumida desde fuera.

**Regla práctica:** exporta lo mínimo necesario. Una superficie pública pequeña es más fácil de mantener.

## Organización de rutas

Los imports se basan en rutas a archivos `.bsk`. Un patrón común en proyectos pequeños es:

```text
mi_app/
  hola.bsk
  lib/
    mate.bsk
```

Y desde `hola.bsk`:

```bsk
usar "lib/mate.bsk" como mate
```

Mantén las rutas estables y relativas a la estructura del proyecto para que el código sea portable dentro del repositorio.

## Paso a paso: extraer un módulo

1. Crea un archivo nuevo, por ejemplo `lib/saludos.bsk`.
2. Mueve la función que quieres reutilizar.
3. Márcala como `publico`.
4. Importa desde el módulo consumidor con `usar`.
5. Ejecuta con `basilisco run` para validar la resolución.

```bsk
# lib/saludos.bsk
publico funcion saludar(nombre) {
  retornar "Hola, " + nombre
}
```

```bsk
# hola.bsk
usar "lib/saludos.bsk" { saludar }
mostrar saludar("Basilisco")
```

## Limitaciones y estado

- **Estable (perfil v0.4)**: las dos formas de `usar` mostradas arriba son la base estable documentada.
- **Solo símbolos públicos**: no hay acceso a miembros privados de otro módulo.
- **Resolución local**: los ejemplos asumen módulos presentes en el proyecto/rutas locales. Para dependencias gestionadas por el paquete, combina esto con `basilisco.toml` y `basilisco instalar` (ver [Paquetes](./packages.md)).

## Errores comunes

- **Importar un nombre no público**: el símbolo no estará disponible; marca la definición con `publico` en el módulo origen.
- **Ruta equivocada**: verifica la ruta relativa y el nombre del archivo `.bsk`.
- **Confundir alias con nombre de símbolo**: con `usar "a.bsk" como a`, llamas `a.funcion()`; con selección, llamas `funcion()` directamente.
- **Colisión de nombres en selección**: si dos módulos exportan el mismo nombre, prefiere alias para desambiguar.
- **Mover archivos sin actualizar imports**: los imports por ruta deben reflejar la estructura real del proyecto.

## Resumen

| Forma | Sintaxis | Uso típico |
|---|---|---|
| Alias | `usar "a.bsk" como a` | Muchas exportaciones, claridad de procedencia |
| Selectiva | `usar "a.bsk" { f, C }` | Pocos símbolos, llamadas cortas |
