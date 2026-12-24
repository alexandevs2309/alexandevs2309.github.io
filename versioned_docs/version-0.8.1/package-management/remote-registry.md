---
sidebar_position: 3
title: 'Registro remoto'
description: 'Registro remoto R6 de BASILISCO: comandos, estado experimental verificado en aislamiento y límites del despliegue público'
---

# Registro remoto

> **Estado:** Experimental — verificado en aislamiento

BASILISCO incluye un flujo de registro remoto (R6) para autenticación, namespaces y distribución de paquetes BPK. Este flujo ha sido verificado en un **entorno aislado**. **No** existe un servicio público productivo desplegado por defecto en 0.8.1.

## Conceptos clave

- **R6**: nombre de la línea/flujo de registro remoto (servidor basado en Axum/SQLx según el contexto técnico del proyecto).
- **Alcance funcional**: autenticación, namespaces y paquetes BPK.
- **Verificación**: instalación remota con Ed25519 + SHA-256.
- **Estado real**: experimental/verificado en aislamiento, no despliegue público productivo por defecto.

## Comandos de CLI relacionados

La CLI expone comandos para interactuar con registros:

- `registry` — gestión de registros configurados
- `login` — autenticación
- `logout` — cierre de sesión
- `whoami` — identidad actual
- `search` — búsqueda de paquetes
- `info` — información de paquete/registro

### Subcomandos de `registry`

- `add`
- `list`
- `remove`
- `set-default`
- `enable`
- `disable`
- `info`

> La sintaxis exacta (argumentos/flags) puede variar por versión. Usa `--help` para confirmar.

## Ejemplos de uso

### Buscar paquetes

```bash
# terminal
basilisco search mates
```

### Ver ayuda de registro

```bash
# terminal
basilisco registry --help
```

### Ver identidad autenticada

```bash
# terminal
basilisco whoami
```

### Gestionar registros configurados

```bash
# terminal
basilisco registry list
```

(Los subcomandos concretos como `add`/`set-default` requieren argumentos; consúltalos con `basilisco registry <subcomando> --help`.)

## Flujo típico (entorno controlado)

1. Configura un registro con `basilisco registry add ...` (según tu entorno).
2. Selecciona el registro por defecto si aplica (`set-default`).
3. Autentícate con `basilisco login`.
4. Confirma identidad con `basilisco whoami`.
5. Busca paquetes con `basilisco search`.
6. Instala con `basilisco instalar-remoto <url>` cuando tengas el artefacto/origen verificado.

Como no hay un servicio público por defecto, este flujo asume que tú (o tu organización) dispones de un registro compatible.

## Seguridad y verificación

Las descargas remotas se verifican criptográficamente:

- **Ed25519** (firma)
- **SHA-256** (integridad)

Si la verificación falla, la instalación se aborta. Ver [Firmas](./signatures.md) y [Formato BPK](./bpk-format.md).

## Qué significa “verificado en aislamiento”

- Se validó el flujo en un entorno controlado.
- No equivale a SLA, disponibilidad pública ni soporte de producción global.
- La operación real depende de cómo despliegues/configures el registro.

## Limitaciones y estado

- **Experimental**: API operativa y detalles pueden cambiar.
- **No público por defecto**: no documentar ni asumir una URL oficial pública como parte del producto.
- **Requiere configuración**: necesitas un registro accesible y credenciales cuando corresponda.
- **Dependencia de red/infra**: a diferencia del flujo local, el remoto introduce fallos de red, auth y disponibilidad.

## Errores comunes

- **Asumir que `search` funciona sin registro configurado**: el comando depende de un registro accesible.
- **Confundir verificación en aislamiento con producción**: son estados distintos.
- **Publicar credenciales**: no guardes tokens/secretos en el repositorio.
- **No comprobar `--help`**: automatizar contra una sintaxis no verificada puede romper scripts.
- **Usar remoto para lo que el flujo local resuelve**: si la dependencia es local, el flujo estable es más simple y reproducible.

## Ver también

- [Gestión de paquetes](./index.md)
- [Publicación](../modules/publishing.md)
- [Firmas](./signatures.md)
