---
sidebar_position: 3
title: 'Paquetes'
description: 'Estructura de proyecto con basilisco.toml, directorio paquetes/ y comandos de inicialización e instalación local'
---

# Paquetes

> **Estado:** Estable (perfil v0.4)

Un paquete BASILISCO es un proyecto con un manifiesto `basilisco.toml`, código `.bsk` y (opcionalmente) dependencias locales. El toolchain proporciona comandos para crear la estructura inicial, agregar dependencias y resolverlas de forma reproducible.

## Conceptos clave

- **`basilisco inicializar` / `init`**: crea la estructura base del proyecto.
- **`basilisco nuevo` / `new`**: crea un archivo de programa inicial.
- **`basilisco instalar` / `install`**: resuelve dependencias locales y escribe el lockfile.
- **`basilisco agregar` / `add`** y **`basilisco quitar`**: gestionan dependencias del proyecto.
- **`basilisco.toml`**: manifiesto con metadatos del paquete (nombre, versión) y dependencias.
- **`paquetes/`**: directorio usado por el flujo local de dependencias.

## Estructura típica

Al inicializar un proyecto, obtienes una base como esta:

```text
mi_app/
  basilisco.toml
  hola.bsk
  paquetes/
```

- `basilisco.toml` declara la identidad del paquete y sus dependencias.
- `hola.bsk` es un punto de entrada de ejemplo para ejecutar de inmediato.
- `paquetes/` es el lugar donde el flujo local organiza dependencias.

## Manifiesto `basilisco.toml`

El manifiesto identifica el paquete y declara dependencias. Como mínimo, contiene metadatos como nombre y versión. Las dependencias se declaran en el manifiesto y se materializan/resuelven mediante el toolchain.

Ejemplo conceptual (la forma exacta puede variar según el comando que la generó):

```toml
[paquete]
nombre = "mi_app"
version = "0.1.0"

[dependencias]
# dependencias locales gestionadas por el toolchain
```

> Nota: trata el manifiesto como la fuente declarativa. Evita editarlo a mano de forma inconsistente con el lockfile; después de cambios de dependencias, ejecuta `basilisco instalar`.

## Flujo paso a paso

### 1. Crear un proyecto

```bash
# terminal
basilisco inicializar mi_app
```

Esto crea la carpeta del proyecto con `basilisco.toml`, `hola.bsk` y `paquetes/`.

### 2. Ejecutar el programa inicial

```bash
# terminal
basilisco run mi_app/hola.bsk
```

También puedes entrar al directorio del proyecto y ejecutar el archivo desde ahí.

### 3. Agregar una dependencia local

```bash
# terminal
basilisco agregar ./mi_lib
```

`agregar`/`add` registra la dependencia en el manifiesto del proyecto (flujo local).

### 4. Resolver e instalar

```bash
# terminal
basilisco instalar
```

`instalar`/`install` resuelve dependencias locales y escribe/actualiza `basilisco.lock`.

### 5. Inspeccionar paquetes resueltos

```bash
# terminal
basilisco paquetes
```

Muestra el estado de paquetes/dependencias según el lockfile.

## Comandos relacionados

| Comando | Alias | Propósito |
|---|---|---|
| `inicializar` | `init` | Crea estructura de proyecto |
| `nuevo` | `new` | Crea un archivo/programa inicial |
| `agregar` | `add` | Agrega una dependencia |
| `quitar` | — | Quita una dependencia |
| `instalar` | `install` | Resuelve dependencias locales y escribe lockfile |
| `actualizar` | — | Actualiza respetando bloqueos del lockfile |
| `paquetes` | — | Lista dependencias resueltas |

> Si un comando o alias no se comporta como esperas en tu versión, verifica con `basilisco --help` o `basilisco <comando> --help`.

## Resolución local

En 0.8.1, el flujo estable descrito es **local**:

- Las dependencias se resuelven por rutas y ubicaciones del proyecto como `paquetes/` o `vendor/`.
- El resultado se fija en `basilisco.lock`.
- Esto permite reproducir builds sin depender de un servicio remoto.

Para instalación remota verificada (experimental), ver [Gestión de paquetes](../package-management/index.md).

## Limitaciones y estado

- **Estable**: inicialización de proyecto, manifiesto, instalación local y lockfile.
- **Experimental**: publicación y flujos de registro remoto; no asumas disponibilidad de un registry público productivo por defecto.
- **Alcance local**: esta página documenta el flujo local soportado por el perfil estable.

## Errores comunes

- **No ejecutar `instalar` tras cambiar dependencias**: el lockfile puede quedar desactualizado respecto al manifiesto.
- **Olvidar versionar `basilisco.toml`**: otros colaboradores no podrán reproducir la configuración del paquete.
- **Editar el lockfile a mano**: trátalo como archivo generado por el toolchain.
- **Confundir `nuevo` con `inicializar`**: `inicializar` crea la estructura del proyecto; `nuevo` crea un archivo/programa inicial.
- **Rutas de dependencia local incorrectas**: verifica que la ruta pasada a `agregar` exista.

## Ver también

- [Lockfile](./lockfile.md)
- [Imports](./imports.md)
- [Gestión de paquetes](../package-management/index.md)
