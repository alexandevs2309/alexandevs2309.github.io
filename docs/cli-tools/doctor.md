---
sidebar_position: 4
title: 'basilisco doctor'
description: 'Diagnóstico del entorno para BASILISCO 0.8.1: qué revisa, cómo interpretarlo y qué hacer según el resultado'
---

# basilisco doctor

`basilisco doctor` es el comando de diagnóstico del entorno. Sirve para confirmar qué herramientas detecta BASILISCO en tu sistema y para recopilar información útil antes de depurar un problema.

## Cuándo usarlo

- Después de instalar BASILISCO (primera verificación).
- Cuando `basilisco` o `bsk` funcionan mal en una máquina nueva.
- Antes de compilar desde fuente o usar `cargo install`.
- Antes de reportar un bug (adjunta su salida).

## Uso

```bash
basilisco doctor
```

No requiere un archivo `.bsk`. Puedes ejecutarlo en cualquier directorio.

## Qué revisa (0.8.1)

Según el comportamiento documentado de 0.8.1, `doctor` reporta:

- versión de BASILISCO;
- `rustc` (Rust compiler);
- `cc` (compilador C);
- `node`;
- target wasm detectado.

## Ejemplo de sesión

```bash
$ basilisco --version
BASILISCO 0.8.1

$ basilisco doctor
# (la salida exacta depende de tu sistema)
# Revisa que la versión y las herramientas detectadas coincidan con tu entorno.
```

> La salida concreta puede variar por plataforma e instalación. Lo importante es confirmar qué está presente y qué falta.

## Cómo interpretar los resultados

| Resultado | Qué significa | Acción recomendada |
|-----------|---------------|--------------------|
| `rustc` presente (1.94+) | Puedes compilar desde fuente / usar `cargo install` | Ninguna acción si ya funciona |
| `rustc` falta | No podrás compilar desde fuente | Instala Rust solo si lo necesitas |
| `cc` falta | Puede fallar compilación/enlace nativa o flujos FFI | Instala build tools (gcc/clang/Xcode CLT) |
| `node` falta | Puede afectar flujos que dependan de Node | Instálalo si tu flujo lo requiere |
| target wasm no detectado | Flujos wasm pueden no estar listos | Instala el target wasm que uses |

## Casos comunes

### "Solo quiero ejecutar programas .bsk"

Si instalaste un binario precompilado, normalmente basta con:

```bash
basilisco --version
basilisco run hola.bsk
```

`doctor` puede mostrar faltantes (por ejemplo `rustc`) que **no** impiden ejecutar `.bsk` con el binario ya instalado.

### "Quiero compilar desde fuente"

En este caso sí importa que `doctor` detecte Rust y, según el flujo, `cc`.

```bash
rustc --version
cc --version
basilisco doctor
```

### "El editor no funciona"

`doctor` ayuda a confirmar el entorno base, pero también revisa la configuración del editor (especialmente `basilisco.executable`).

```bash
basilisco doctor
basilisco lsp
```

## Checklist para reportar un problema

Incluye esto en tu reporte:

```bash
basilisco --version
basilisco doctor
```

Además:
- sistema operativo y arquitectura;
- cómo instalaste BASILISCO (script, .deb, .msi, cargo, fuente);
- comando que falló y salida completa.

## Problemas frecuentes

| Síntoma | Causa probable | Solución |
|---------|----------------|----------|
| `doctor` no se encuentra | BASILISCO no está en `PATH` | Revisa instalación/PATH |
| `rustc` no detectado pero sí está instalado | PATH diferente en esa terminal/sesión | Abre una terminal nueva y revisa `which rustc` |
| `cc` no detectado en Linux | Faltan build tools | Instala `build-essential` / herramientas de desarrollo |
| `cc` no detectado en macOS | Faltan Command Line Tools | Ejecuta `xcode-select --install` |

## Ver también

- [Entorno](../configuration/environment.md)
- [Errores frecuentes](../troubleshooting/common-errors.md)
- [Configuración del editor](../configuration/editor.md)
