---
sidebar_position: 2
title: 'basilisco.toml'
description: 'Referencia práctica del manifiesto basilisco.toml: campos conocidos, ejemplos, lockfile y limitaciones del parser TOML'
---

# basilisco.toml

`basilisco.toml` es el manifiesto del proyecto/paquete en BASILISCO. Se ubica en la raíz del proyecto y concentra metadatos (nombre, versión, licencia, etc.) y configuración relacionada con el paquete.

## Para qué sirve

- Identificar el paquete/proyecto (nombre y versión).
- Declarar metadatos como descripción, licencia o repositorio.
- Registrar configuración del proyecto (por ejemplo, preferencias como el motor).
- Servir como base para el flujo de dependencias (`install`, `add`, `remove`, `update`) y del lockfile.

## Crear un manifiesto

La forma más simple es inicializar un proyecto:

```bash
basilisco inicializar mi-proyecto
cd mi-proyecto
```

Esto crea una estructura base (incluye `basilisco.toml`, `hola.bsk` y `paquetes/`).

También puedes crear un proyecto/paquete con:

```bash
basilisco nuevo mi-paquete
```

## Ejemplo mínimo

```toml
[paquete]
nombre = "mi_proyecto"
version = "0.1.0"
```

## Ejemplo más completo (campos conocidos)

```toml
[paquete]
nombre = "mi_proyecto"
version = "0.1.0"
descripcion = "Proyecto de ejemplo en BASILISCO"
licencia = "Apache-2.0"
repositorio = "https://github.com/usuario/mi_proyecto"
```

> Los campos anteriores son los que aparecen documentados en el material de 0.8.1. Si tu flujo usa campos adicionales, valida que la versión instalada los acepte.

## Secciones y campos (lo que se conoce)

### `[paquete]`

| Campo | Tipo esperado (práctico) | Ejemplo | Notas |
|-------|--------------------------|---------|-------|
| `nombre` | texto | `"mi_proyecto"` | Identificador del paquete/proyecto |
| `version` | texto | `"0.1.0"` | Versión del paquete |
| `descripcion` | texto | `"..."` | Opcional, descriptivo |
| `licencia` | texto | `"Apache-2.0"` | Opcional |
| `repositorio` | texto | `"https://..."` | Opcional |

### `[motor]` (preferencia)

Ejemplo documentado:

```toml
[motor]
preferido = "vm"
```

- `vm`: VM/MIR (ruta por defecto).
- `arbol`: Tree-Walk (fallback/alternativo).

Esta sección expresa una preferencia de motor. Para pruebas puntuales desde CLI también puedes usar `basilisco run --motor=vm` o `--motor=arbol`.

### Dependencias

El CLI incluye comandos para gestionar dependencias:

```bash
basilisco add <paquete>
basilisco remove <paquete>
basilisco update
basilisco instalar
```

El manifiesto (`basilisco.toml`) y el lockfile (`basilisco.lock`) participan en este flujo. Como la sintaxis exacta puede depender del soporte implementado por la versión, una práctica segura es:

1. declarar/gestionar dependencias con los comandos del CLI;
2. revisar el diff en `basilisco.toml` y `basilisco.lock`;
3. confirmar con `basilisco analizar`/`basilisco build` según tu caso.

## `basilisco.lock` (lockfile)

`basilisco.lock` se genera/actualiza cuando instalas o gestionas dependencias.

Buenas prácticas:

- **Versiona el lockfile** en repositorios de aplicación/proyecto para builds reproducibles.
- **No lo edites a mano** salvo que sepas exactamente lo que haces.
- Si hay inconsistencias, regenera usando el flujo de dependencias (`instalar`/`update`) y revisa el resultado.

## Limitaciones importantes (TOML)

BASILISCO 0.8.1 usa **parsers manuales de subconjunto TOML** para leer el manifiesto (hay dos parsers de subconjunto en el toolchain). Esto implica:

- No se garantiza compatibilidad con **todas** las características avanzadas de TOML.
- Es recomendable mantener el manifiesto simple y cercano a los ejemplos conocidos.
- Si un manifiesto "válido en TOML" falla en BASILISCO, simplifica la estructura y vuelve a probar.

## Errores comunes y cómo resolverlos

### 1) "Manifiesto inválido" o error al parsear

**Síntomas**
- `basilisco instalar`, `basilisco build` o comandos del proyecto fallan con error de manifiesto (código de salida 3 en casos de manifiesto/dependencias).

**Causas probables**
- TOML mal formado (comillas, corchetes, claves duplicadas).
- Uso de una característica TOML no soportada por el parser de subconjunto.
- Campos escritos con nombres distintos a los esperados.

**Qué hacer**
```bash
# Revisar el archivo
cat basilisco.toml

# Reintentar con un manifiesto mínimo
# (deja solo [paquete] nombre/version y vuelve a agregar campos)
```

### 2) Cambiaste dependencias pero no se refleja el estado

**Causa probable**
- Falta ejecutar `instalar`/`update` o el lockfile no se actualizó.

**Qué hacer**
```bash
basilisco instalar
# o
basilisco update
```

### 3) El editor no "ve" la configuración del proyecto

El editor no se configura con `basilisco.toml`, sino con ajustes del editor (por ejemplo `basilisco.executable` en VS Code). Revisa [Configuración del editor](./editor.md).

## Checklist rápido antes de commitear

- `basilisco.toml` tiene `[paquete].nombre` y `[paquete].version`.
- El archivo usa una estructura TOML simple.
- `basilisco.lock` está actualizado si el proyecto usa dependencias.
- `basilisco analizar` o `basilisco build` (según corresponda) funciona en tu entorno.
