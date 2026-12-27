---
sidebar_position: 4
title: 'Lockfile'
description: 'basilisco.lock: grafo de dependencias resuelto, reproducción de builds y uso con instalar/paquetes/actualizar'
---

# Lockfile

> **Estado:** Estable (perfil v0.4)

`basilisco.lock` es el archivo que fija el grafo de dependencias resuelto por el toolchain. Su función es que la instalación sea **reproducible**: el mismo proyecto debe resolver el mismo conjunto de dependencias en distintas máquinas.

## Conceptos clave

- **Generado por el toolchain**: se escribe/actualiza al resolver dependencias (por ejemplo con `basilisco instalar`).
- **Reproducibilidad**: captura el resultado de la resolución, no solo la intención declarada en `basilisco.toml`.
- **Visible**: `basilisco paquetes` lista el estado resuelto.
- **Actualización controlada**: `basilisco actualizar` respeta los bloqueos definidos por el lockfile.
- **Debe versionarse**: se recomienda incluirlo en control de versiones junto a `basilisco.toml`.

## ¿Por qué existe un lockfile?

`basilisco.toml` declara **qué** dependencias quiere el proyecto. `basilisco.lock` registra **qué** se resolvió concretamente. Esta separación evita sorpresas cuando:

- se clona el proyecto en otra máquina;
- se ejecuta CI;
- se colabora en equipo;
- se vuelve a instalar después de un tiempo.

Sin lockfile, dos instalaciones podrían terminar con grafos distintos.

## Flujo típico

### Generar o actualizar el lockfile

```bash
# terminal
basilisco instalar
```

`instalar`/`install` resuelve dependencias locales y escribe `basilisco.lock`.

### Inspeccionar lo resuelto

```bash
# terminal
basilisco paquetes
```

Usa este comando para ver las dependencias/paquetes según la resolución actual.

### Actualizar dependencias con control

```bash
# terminal
basilisco actualizar
```

`actualizar` trabaja respetando los bloqueos del lockfile. Esto permite actualizar dentro de lo esperado por el proyecto en lugar de resolver “desde cero” de forma implícita.

## Cuándo se modifica

Es normal que `basilisco.lock` cambie cuando:

- agregas una dependencia (`basilisco agregar ...`);
- quitas una dependencia (`basilisco quitar ...`);
- ejecutas `basilisco instalar` después de cambios en el manifiesto;
- ejecutas una actualización que cambie la resolución.

Si el manifiesto no cambió y nadie ejecutó un comando de resolución/actualización, el lockfile no debería cambiar.

## Buenas prácticas

- **Versiona el lockfile**: commitéalo junto con `basilisco.toml`.
- **Revisa diffs**: un cambio en el lockfile significa un cambio en el grafo resuelto; revísalo en PRs.
- **No lo edites a mano**: usa los comandos del toolchain para regenerarlo.
- **Regenera ante dudas**: si el estado local es inconsistente, vuelve a ejecutar `basilisco instalar` y revisa el resultado.

## Relación con `basilisco.toml`

| Archivo | Rol | ¿Quién lo escribe? |
|---|---|---|
| `basilisco.toml` | Declaración de metadatos y dependencias | Tú / comandos de gestión de dependencias |
| `basilisco.lock` | Grafo resuelto y bloqueado | Toolchain (`instalar`, flujos de resolución) |

Ambos son necesarios: el manifiesto expresa intención; el lockfile expresa resolución.

## Limitaciones y estado

- **Estable (perfil v0.4)**: lockfile local como parte del flujo estable de paquetes.
- **Ámbito local**: la resolución documentada se basa en dependencias locales/rutas (`paquetes/`, `vendor/`).
- **No es un registro**: el lockfile no reemplaza a un registro remoto; solo registra la resolución.

## Errores comunes

- **Ignorar el lockfile en git**: provoca instalaciones no reproducibles entre equipos.
- **Editar manualmente**: puede dejar el grafo en un estado inválido o inconsistente con el manifiesto.
- **Actualizar sin revisar**: un cambio de lockfile puede afectar el comportamiento; revisa el diff.
- **Borrar el lockfile sin motivo**: pierdes la referencia de resolución conocida; si lo regeneras, confirma que el resultado es el esperado.

## Ver también

- [Paquetes](./packages.md)
- [Gestión de paquetes](../package-management/index.md)
