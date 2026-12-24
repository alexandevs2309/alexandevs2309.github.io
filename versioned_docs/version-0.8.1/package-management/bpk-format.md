---
sidebar_position: 2
title: 'Formato BPK'
description: 'Formato de paquete BPK en BASILISCO: artefacto con metadatos, firma Ed25519 y hash SHA-256 para instalación remota verificada'
---

# Formato BPK

> **Estado:** Experimental (0.8.x)

BPK es el formato de paquete usado por el flujo remoto de BASILISCO. Un paquete BPK empaqueta código y metadatos junto con información criptográfica que permite verificar su autenticidad e integridad antes de instalarlo.

## Conceptos clave

- **Paquete firmado**: el artefacto incluye una firma Ed25519.
- **Integridad verificable**: el contenido se valida con un resumen SHA-256.
- **Verificación obligatoria en remoto**: la descarga remota se verifica antes de descomprimir o ejecutar.
- **Uso experimental**: el formato forma parte del flujo remoto verificado en entorno aislado.

## Qué contiene un BPK (visión funcional)

A nivel funcional, un BPK transporta:

- **Código del paquete**: los archivos necesarios para su consumo.
- **Metadatos**: información que identifica el paquete (por ejemplo datos de paquete/versionado según el manifiesto del ecosistema).
- **Firma Ed25519**: prueba criptográfica asociada al artefacto.
- **Resumen SHA-256**: huella para comprobar que el artefacto no fue alterado.

> Esta página describe el contrato observable del formato en 0.8.1 (firma + hash + verificación). No asumas campos internos adicionales no documentados.

## Por qué importa la verificación

Instalar código remoto sin verificación implica dos riesgos principales:

- **Suplantación**: recibir un artefacto que no proviene de quien dice.
- **Alteración**: recibir un artefacto modificado en tránsito o en el origen.

BPK aborda esto con dos controles complementarios:

| Control | Qué detecta |
|---|---|
| SHA-256 | Cambios en el contenido (integridad) |
| Ed25519 | Firma no válida para el artefacto esperado (autenticidad) |

## Flujo de instalación remota

```bash
# terminal
basilisco instalar-remoto <url-del-paquete>
```

Flujo esperado:

1. Se obtiene el artefacto remoto.
2. Se calcula/verifica el SHA-256.
3. Se verifica la firma Ed25519.
4. Solo si ambas comprobaciones pasan, el paquete se acepta para su uso/descompresión.
5. Si alguna comprobación falla, la instalación se aborta.

## Relación con el manifiesto y el lockfile

- `basilisco.toml` declara dependencias a nivel de proyecto.
- `basilisco.lock` fija la resolución.
- BPK es el artefacto de distribución para el flujo remoto experimental.

No confundas el formato del artefacto (BPK) con el manifiesto del proyecto (`basilisco.toml`).

## Buenas prácticas

- Usa fuentes remotas conocidas y controladas.
- Trata la verificación criptográfica como requisito, no como opción.
- Registra qué URL/origen se usó al probar instalaciones remotas.
- Prefiere el flujo local estable para dependencias internas del proyecto.

## Limitaciones y estado

- **Experimental (0.8.x)**: el formato/flujo remoto puede evolucionar.
- **Registro no público por defecto**: no existe un servicio público productivo desplegado por defecto.
- **Verificado en aislamiento**: la validación del ecosistema remoto R6 se hizo en entorno aislado.
- **Sin promesas de campos extra**: evita depender de estructura interna no documentada del paquete.

## Errores comunes

- **Confundir BPK con un ZIP genérico**: un BPK válido en este flujo implica verificación criptográfica.
- **Ignorar fallos de verificación**: un fallo de SHA-256 o firma debe considerarse bloqueo duro.
- **Asumir distribución pública**: el formato no implica que haya un registry público disponible.
- **Mezclar flujo local y remoto**: para reproducibilidad local estable usa `instalar` + lockfile; `instalar-remoto` es otro flujo.

## Ver también

- [Firmas](./signatures.md)
- [Registro remoto](./remote-registry.md)
- [Gestión de paquetes](./index.md)
