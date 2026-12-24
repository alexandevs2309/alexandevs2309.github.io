---
sidebar_position: 5
title: 'self-update'
description: 'Actualización del binario de BASILISCO con verificación Ed25519 + SHA-256 y protección anti-downgrade'
---

# self-update

`self-update` (o `selfupdate`) es el comando para actualizar el binario de BASILISCO desde el propio CLI. En 0.8.1 se considera **experimental**, pero incorpora verificaciones de seguridad importantes.

## Uso

```bash
basilisco self-update
```

Alias/variante:

```bash
basilisco selfupdate
```

## Qué hace (según el diseño de 0.8.1)

El flujo de `self-update` está diseñado para:

1. detectar una versión nueva disponible;
2. descargar el artefacto correspondiente;
3. verificar la integridad con **SHA-256**;
4. verificar la firma con **Ed25519**;
5. aplicar la actualización solo si las verificaciones pasan;
6. rechazar downgrades (protección **anti-downgrade**).

## Garantías de seguridad (lo que debes saber)

| Mecanismo | Qué protege |
|-----------|-------------|
| SHA-256 | Integridad del archivo descargado (detecta corrupción o alteración) |
| Ed25519 | Autenticidad (que el artefacto proviene de la fuente esperada) |
| Anti-downgrade | Evita volver a una versión anterior a la instalada |

Si alguna verificación falla, la actualización no debería aplicarse.

## Antes de actualizar

Recomendaciones:

```bash
# Ver versión actual
basilisco --version

# Revisar entorno (opcional pero útil)
basilisco doctor
```

Si estás en un entorno corporativo o con proxy/firewall estricto, asegúrate de que el sistema pueda acceder a los endpoints de descarga usados por el toolchain.

## Después de actualizar

Verifica que la versión cambió y que el binario responde:

```bash
basilisco --version
bsk --version
basilisco doctor
```

Si tienes más de una instalación en `PATH` (por ejemplo una en `/usr/local/bin` y otra en `~/.cargo/bin`), confirma cuál se está ejecutando:

```bash
which basilisco
which bsk
```

## Cuándo usar actualización manual en vez de self-update

Usa la instalación manual (descarga desde Releases) si:

- `self-update` falla por red/proxy;
- necesitas una instalación reproducible en un script controlado;
- quieres verificar manualmente los checksums publicados;
- estás en una plataforma/paquete donde prefieres gestionar la actualización por el sistema (`.deb`, `.msi`, etc.).

### Alternativa manual (ejemplos)

**Linux (.deb):**
```bash
# Descarga el .deb de la release y luego instala
sudo dpkg -i basilisco_0.8.1_amd64.deb
```

**Linux (.tar.gz):**
```bash
tar -xzf basilisco-0.8.1-linux-x86_64.tar.gz
sudo mv basilisco /usr/local/bin/
sudo mv bsk /usr/local/bin/
```

También puedes reinstalar con Cargo (si usas Rust):

```bash
cargo install basilisco
```

## Solución de problemas

| Síntoma | Causa probable | Qué hacer |
|---------|----------------|-----------|
| `self-update` falla por red | Sin conexión, DNS, proxy o firewall | Reintenta, revisa red/proxy o usa instalación manual |
| La actualización se rechaza | Verificación SHA-256/Ed25519 falló o hay intento de downgrade | No fuerces la instalación; descarga manualmente desde Releases |
| "Se actualizó" pero `--version` no cambia | Estás ejecutando otro binario en `PATH` | Revisa `which basilisco` / `Get-Command basilisco` |
| Permiso denegado al reemplazar binario | El binario está en una ruta protegida | Ejecuta con permisos adecuados o reinstala en una ruta de usuario |

## Buenas prácticas

- Actualiza primero en una máquina de desarrollo, no directo en producción.
- Guarda la salida de `basilisco --version` antes y después.
- Si mantienes proyectos críticos, prueba `basilisco analizar` y `basilisco run` sobre un caso mínimo tras actualizar.

## Ver también

- [Instalación](../getting-started/installation.md)
- [basilisco doctor](./doctor.md)
- [Solución de problemas](../troubleshooting/)
