---
sidebar_position: 5
title: 'Publicación'
description: 'Publicación de paquetes con publish/publicar en BASILISCO 0.8.1: estado experimental, firmas y alcance real del registro remoto'
---

# Publicación

> **Estado:** Experimental (0.8.x)

BASILISCO 0.8.1 incluye comandos de publicación en el toolchain (`publish` / `publicar`) y un flujo de registro remoto con paquetes BPK firmados. Sin embargo, el **servicio público productivo no está desplegado por defecto**. La verificación del registro remoto R6 se realizó en un **entorno aislado**.

Esto significa que puedes aprender y preparar el flujo, pero no debes asumir que existe un registry público listo para uso general en producción.

## Conceptos clave

- **`basilisco publish` / `publicar`**: comando de publicación expuesto por el toolchain.
- **Registro remoto R6**: autenticación, namespaces y paquetes BPK verificados en aislamiento.
- **BPK firmado**: los paquetes remotos usan firma Ed25519 y resumen SHA-256.
- **Verificación obligatoria**: la descarga remota se verifica antes de descomprimir o ejecutar.
- **Estado real**: capacidad experimental del toolchain, no servicio público productivo por defecto.

## Antes de publicar

Aunque el comando exista, confirma el estado de tu entorno:

1. Verifica la CLI disponible:

```bash
# terminal
basilisco --help
basilisco publish --help
```

2. Confirma que tienes un registro configurado y accesible (si tu flujo lo requiere).
3. Asegúrate de que `basilisco.toml` y `basilisco.lock` estén en un estado coherente.
4. Entiende que la publicación remota depende de infraestructura/registro, no solo del comando local.

## Comando de publicación

```bash
# terminal
basilisco publish
```

Alias en español (según la CLI):

```bash
# terminal
basilisco publicar
```

> Si un comando del contrato de CLI figura como candidato en algún material, verifícalo con `--help` en tu versión instalada. La disponibilidad efectiva puede depender de la versión/build.

## Modelo de seguridad para paquetes remotos

El flujo remoto de paquetes está diseñado alrededor de verificación criptográfica:

- **Ed25519** para firma del paquete.
- **SHA-256** para integridad del artefacto.
- **Fallo de verificación = instalación abortada**.

Esto aplica al consumo/instalación remota (`instalar-remoto`). La publicación forma parte del mismo ecosistema experimental de paquetes firmados.

Ver detalles en:

- [Formato BPK](../package-management/bpk-format.md)
- [Firmas](../package-management/signatures.md)
- [Registro remoto](../package-management/remote-registry.md)

## Qué significa “experimental” aquí

Experimental en 0.8.1 implica:

- el flujo existe y se ha verificado en condiciones controladas/aisladas;
- puede cambiar en detalles operativos o de integración;
- no se debe comunicar como servicio público productivo por defecto;
- la documentación debe evitar promesas de disponibilidad global.

## Flujo prudente recomendado

1. Usa el flujo local estable (`instalar`, `paquetes`, lockfile) como base.
2. Si pruebas publicación/registro remoto, hazlo en un entorno controlado.
3. Verifica firmas e integridad en toda instalación remota.
4. Documenta internamente qué registro usaste y con qué versión de la CLI.

## Limitaciones y estado

- **No hay registry público productivo por defecto**: no asumas un endpoint oficial público listo.
- **R6 verificado en aislamiento**: la validación reportada no equivale a despliegue público general.
- **Toolchain en evolución**: confirma subcomandos y flags con `--help`.
- **Dependencia de configuración**: publicar/consumir remotamente requiere registro y credenciales/configuración apropiadas.

## Errores comunes

- **Asumir que `publish` implica hosting público**: el comando no garantiza que exista un servicio público configurado.
- **No verificar la versión de CLI**: documentación y binario pueden diferir si usas otra build.
- **Publicar sin lockfile coherente**: dificulta reproducir exactamente el estado del paquete.
- **Ignorar la verificación criptográfica**: en remoto, la confianza depende de firma e integridad.
- **Tratar el flujo remoto como estable**: para 0.8.1, el flujo local es la base estable.

## Resumen

| Aspecto | Estado |
|---|---|
| `publish` / `publicar` | Disponible en toolchain (experimental) |
| Paquetes BPK firmados | Sí (Ed25519 + SHA-256) |
| Registro remoto R6 | Verificado en entorno aislado |
| Servicio público productivo por defecto | No |
