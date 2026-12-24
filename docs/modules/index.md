---
sidebar_position: 1
title: 'Módulos y paquetes'
description: 'Organización del código en módulos .bsk, visibilidad pública y relación con paquetes y lockfile en BASILISCO 0.8.1'
---

# Módulos y paquetes

> **Estado:** Estable (perfil v0.4)

En BASILISCO, cada archivo `.bsk` es un **módulo**. Un módulo agrupa definiciones (funciones, tipos, constantes, etc.) y decide cuáles expone al exterior mediante el modificador `publico`. Los módulos se combinan dentro de un **paquete**, descrito por `basilisco.toml` y fijado por `basilisco.lock`.

Esta página resume el modelo mental; las subpáginas detallan imports, manifiesto, lockfile y publicación.

## Conceptos clave

- **Módulo**: una unidad de código correspondiente a un archivo `.bsk`.
- **Importación**: `usar` permite traer otro módulo completo con alias o seleccionar símbolos concretos.
- **Visibilidad**: solo los símbolos marcados como `publico` son accesibles desde otros módulos.
- **Paquete**: proyecto con manifiesto `basilisco.toml`, dependencias y directorio `paquetes/`.
- **Lockfile**: `basilisco.lock` registra el grafo de dependencias resuelto para reproducibilidad.
- **Resolución local**: las dependencias locales se buscan por ruta y en ubicaciones del proyecto como `paquetes/` o `vendor/` (según el flujo de instalación local).

## Modelo de módulo

Un módulo es el límite natural de organización:

- El nombre del archivo y su ruta identifican el módulo dentro del proyecto.
- El código dentro del módulo puede usar definiciones privadas sin exponerlas.
- Los consumidores solo ven la superficie marcada con `publico`.

Esto permite separar implementación y API sin necesidad de un sistema adicional de “paquetes internos”: el archivo es la unidad.

### Ejemplo: módulo que expone una API mínima

```bsk
# lib/mate.bsk
publico funcion sumar(a, b) {
  retornar a + b
}

funcion ayuda_interna() {
  retornar 0
}
```

```bsk
# hola.bsk
usar "lib/mate.bsk" { sumar }

mostrar sumar(2, 3)
```

En este ejemplo, `sumar` es visible desde `hola.bsk`. `ayuda_interna` no está marcada como `publico`, por lo que no forma parte de la API del módulo.

## Formas de importación

BASILISCO soporta dos estilos de `usar` (ver [Imports](./imports.md)):

- **Alias de módulo**: `usar "ruta.bsk" como alias` — accedes a los símbolos públicos a través del alias.
- **Selección de símbolos**: `usar "ruta.bsk" { nombre1, nombre2 }` — importas nombres públicos concretos.

Ambas formas apuntan a un módulo por su ruta. La elección depende de legibilidad y de evitar colisiones de nombres.

## Relación con paquetes

Un proyecto típico creado con el toolchain incluye:

- `basilisco.toml`: manifiesto (nombre, versión y dependencias declaradas).
- `hola.bsk` (u otro punto de entrada): código del programa.
- `paquetes/`: directorio destinado a dependencias/paquetes locales del flujo del proyecto.

El comando `basilisco instalar` resuelve dependencias locales y escribe `basilisco.lock`. El lockfile debe versionarse junto al proyecto para que otros entornos resuelvan el mismo grafo.

## Flujo recomendado

1. Inicializa el proyecto con `basilisco inicializar`.
2. Crea módulos `.bsk` y marca como `publico` solo lo que quieras exponer.
3. Importa con `usar` por ruta (alias o selección).
4. Declara/gestiona dependencias locales y ejecuta `basilisco instalar`.
5. Versiona `basilisco.toml` y `basilisco.lock` juntos.

## Limitaciones y estado

- **Estable (perfil v0.4)**: módulos por archivo, `usar` con alias/selección, `publico`, resolución local y lockfile forman parte del núcleo estable descrito para 0.8.1.
- **Local primero**: la resolución documentada aquí se centra en rutas y dependencias locales (`paquetes/`, `vendor/`). El registro remoto existe como capacidad experimental del toolchain, pero **no** hay un servicio público productivo desplegado por defecto (ver [Publicación](./publishing.md)).
- **Sin suposiciones de registro**: no asumas metadatos o comportamientos de un registro público que no estén disponibles en tu entorno.

## Errores comunes

- **Olvidar `publico`**: si un símbolo no está exportado, no se puede importar desde otro módulo.
- **Ruta incorrecta**: `usar` depende de la ruta al archivo `.bsk`; una ruta mal escrita impide resolver el módulo.
- **No versionar el lockfile**: sin `basilisco.lock` en el repositorio, distintas máquinas pueden resolver un grafo distinto.
- **Confundir módulo con paquete**: un paquete puede contener varios módulos; el manifiesto describe el paquete, no cada archivo individual.

## Resumen

| Concepto | Rol |
|---|---|
| Archivo `.bsk` | Unidad de módulo |
| `publico` | Controla la superficie exportada |
| `usar` | Importa módulos por alias o por símbolos |
| `basilisco.toml` | Manifiesto del paquete |
| `basilisco.lock` | Grafo resuelto y reproducible |
