---
sidebar_position: 1
title: 'Gestión de paquetes'
description: 'Flujo de dependencias en BASILISCO 0.8.1: resolución local estable, lockfile e instalación remota experimental con verificación criptográfica'
---

# Gestión de paquetes

> **Estado:** Estable (local) · Experimental (remoto)

La gestión de paquetes en BASILISCO cubre dos niveles:

- **Local (estable)**: resolución por rutas y directorios del proyecto (`paquetes/`, `vendor/`) con bloqueo en `basilisco.lock`.
- **Remoto (experimental)**: instalación desde registro remoto con verificación Ed25519 + SHA-256, verificada en entorno aislado.

La recomendación para 0.8.1 es tratar el flujo local como base de trabajo y considerar el remoto como capacidad experimental controlada.

## Conceptos clave

- **`instalar` / `install`**: resuelve dependencias locales y genera/actualiza el lockfile.
- **`agregar` / `add`**: agrega una dependencia al proyecto.
- **`quitar`**: elimina una dependencia del proyecto.
- **`paquetes`**: lista dependencias resueltas.
- **`actualizar`**: actualiza respetando bloqueos.
- **`instalar-remoto`**: instala un paquete remoto verificando firma Ed25519 y hash SHA-256.

## Flujo local (estable)

### 1. Inicializar proyecto

```bash
# terminal
basilisco inicializar mi_app
```

### 2. Agregar una dependencia local

```bash
# terminal
basilisco agregar ./mi_lib
```

### 3. Resolver dependencias

```bash
# terminal
basilisco instalar
```

Esto resuelve el grafo local y escribe `basilisco.lock`.

### 4. Consultar dependencias resueltas

```bash
# terminal
basilisco paquetes
```

### 5. Actualizar con control

```bash
# terminal
basilisco actualizar
```

## Resolución local: de dónde salen las dependencias

El flujo estable se basa en:

- **Rutas**: dependencias referenciadas por ruta (por ejemplo una librería dentro del repo o en una ruta relativa).
- **`paquetes/`**: directorio del proyecto usado por el flujo de paquetes.
- **`vendor/`**: ubicación local soportada por el flujo de resolución local.

El objetivo es que la resolución no dependa de un servicio externo para el caso de uso estable.

## Flujo remoto (experimental)

El toolchain incluye instalación remota con verificación criptográfica:

```bash
# terminal
basilisco instalar-remoto <url-del-paquete>
```

Antes de aceptar el paquete, el flujo remoto verifica:

- firma **Ed25519**;
- integridad **SHA-256**.

Si la verificación falla, la instalación se aborta.

> El registro remoto (R6) fue verificado en entorno aislado. No hay servicio público productivo desplegado por defecto.

## Comandos de registro (experimental)

La CLI expone comandos relacionados con registros remotos:

- `registry` (gestión de registros)
- `login`
- `logout`
- `whoami`
- `search`
- `info`

Subcomandos de `registry` documentados:

- `add`
- `list`
- `remove`
- `set-default`
- `enable`
- `disable`
- `info`

Ejemplo:

```bash
# terminal
basilisco search mates
```

> Usa `basilisco registry --help` y `basilisco <comando> --help` para confirmar la sintaxis exacta en tu versión.

## Superficie por estado

| Capacidad | Estado | Notas |
|---|---|---|
| Resolución local por rutas/`paquetes/`/`vendor/` | Estable | Base recomendada en 0.8.1 |
| `basilisco.lock` | Estable | Versionar junto al proyecto |
| `agregar`/`quitar`/`instalar`/`paquetes`/`actualizar` | Estable | Flujo local |
| `instalar-remoto` | Experimental | Verifica Ed25519 + SHA-256 |
| Registro remoto R6 | Experimental | Verificado en aislamiento, no público por defecto |
| `publish`/`publicar` | Experimental | Ver [Publicación](../modules/publishing.md) |

## Buenas prácticas

- Versiona `basilisco.toml` y `basilisco.lock` juntos.
- Prefiere dependencias locales/rutas para flujos reproducibles en 0.8.1.
- Trata cualquier integración remota como experimental y controlada.
- Verifica la ayuda de la CLI (`--help`) antes de automatizar comandos remotos.
- No desactives ni omitas verificaciones de firma/integridad en flujos remotos.

## Limitaciones y estado

- **No hay registry público productivo por defecto**.
- **Remoto experimental**: comandos y operación pueden variar según entorno/versión.
- **Seguridad**: la instalación remota depende de verificación criptográfica; un fallo de verificación debe detener la instalación.

## Errores comunes

- **Mezclar expectativa pública con estado experimental**: el toolchain soporta el flujo, pero no implica servicio público disponible.
- **No ejecutar `instalar` tras `agregar`**: el lockfile no reflejará el cambio.
- **Perder el lockfile**: reduce reproducibilidad.
- **Usar `instalar-remoto` sin entender su origen**: verifica la procedencia del paquete/URL además de la firma.
- **Asumir flags no documentados**: confirma con `--help`.

## Ver también

- [Formato BPK](./bpk-format.md)
- [Firmas](./signatures.md)
- [Registro remoto](./remote-registry.md)
- [Paquetes (módulos)](../modules/packages.md)
