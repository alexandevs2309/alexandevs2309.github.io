---
sidebar_position: 4
title: 'Firmas'
description: 'Verificación criptográfica de paquetes remotos en BASILISCO: Ed25519 para autenticidad y SHA-256 para integridad'
---

# Firmas

> **Estado:** Experimental (0.8.x)

El flujo remoto de paquetes en BASILISCO usa verificación criptográfica obligatoria. Antes de descomprimir o ejecutar un paquete descargado, el toolchain verifica su **firma Ed25519** y su **hash SHA-256**. Si cualquiera de las dos comprobaciones falla, la instalación se aborta.

## Conceptos clave

- **Ed25519**: firma criptográfica usada para validar la autenticidad del paquete.
- **SHA-256**: resumen criptográfico usado para validar la integridad del artefacto.
- **Verificación previa a la instalación**: la comprobación ocurre antes de descomprimir/ejecutar.
- **Fallo duro**: un error de verificación detiene la instalación.

## Modelo de confianza

La verificación responde a dos preguntas distintas:

| Pregunta | Mecanismo | Qué protege |
|---|---|---|
| ¿El contenido llegó intacto? | SHA-256 | Integridad frente a corrupción o modificación |
| ¿El artefacto corresponde a una firma válida? | Ed25519 | Autenticidad frente a suplantación/artefacto no confiable |

Usar ambos controles reduce el riesgo de instalar paquetes manipulados.

## Flujo de verificación

Cuando ejecutas una instalación remota:

```bash
# terminal
basilisco instalar-remoto <url-del-paquete>
```

El proceso esperado es:

1. **Descarga** del artefacto BPK.
2. **Cálculo/comprobación SHA-256**: el hash del artefacto debe coincidir con el esperado.
3. **Comprobación Ed25519**: la firma debe ser válida.
4. **Aceptación**: solo si todo pasa, el paquete se considera apto para instalarse.
5. **Abortar en fallo**: si hay mismatch de hash o firma inválida, no se continúa.

## Qué significa un fallo

### Fallo de SHA-256

Indica que el artefacto no coincide con el contenido esperado. Causas típicas:

- descarga incompleta o corrupta;
- artefacto modificado;
- archivo incorrecto servido por la URL.

**Acción:** no instalar. Reintenta solo desde una fuente confiable y verifica el origen.

### Fallo de Ed25519

Indica que la firma no valida el artefacto. Causas típicas:

- paquete no firmado por la clave esperada;
- artefacto alterado;
- metadatos/artefacto no corresponden.

**Acción:** no instalar. Trátalo como artefacto no confiable.

## Buenas prácticas operativas

- Instala remoto solo desde orígenes controlados.
- No ignores errores de verificación ni intentes "forzar" la instalación.
- Mantén trazabilidad de qué URL y qué paquete se intentó instalar.
- En equipos/CI, registra los fallos de verificación como incidentes de seguridad potenciales.
- Prefiere el flujo local estable cuando no necesites distribución remota.

## Alcance en 0.8.1

- La verificación criptográfica es parte del flujo remoto experimental.
- El ecosistema de registro remoto (R6) fue verificado en entorno aislado.
- No hay servicio público productivo desplegado por defecto.

Esto hace que la verificación sea especialmente importante: no asumas confianza por “registro público oficial” porque ese despliegue no es el estado por defecto.

## Limitaciones y estado

- **Experimental (0.8.x)**: detalles operativos del flujo remoto pueden evolucionar.
- **Sin sandbox por verificación**: la firma/integridad reduce riesgo de suministro, pero no convierte al código en seguro por sí mismo.
- **Código ejecutable**: un paquete verificado sigue siendo código que corre en tu entorno; revisa su procedencia.

## Errores comunes

- **Confundir integridad con seguridad total**: SHA-256 confirma que no cambió; no prueba que el código sea benigno.
- **Confiar solo en la URL**: la URL puede ser incorrecta o comprometida; por eso existe la verificación.
- **Continuar tras un fallo**: cualquier fallo de verificación debe abortar el flujo.
- **Asumir que el entorno remoto está “en producción”**: en 0.8.1 el estado documentado es experimental/verificado en aislamiento.

## Ver también

- [Formato BPK](./bpk-format.md)
- [Registro remoto](./remote-registry.md)
- [Gestión de paquetes](./index.md)
