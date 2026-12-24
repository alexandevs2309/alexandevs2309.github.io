---
sidebar_position: 3
title: 'Configuración CLI'
description: 'Cómo se configura el CLI de BASILISCO: basilisco.toml, basilisco.lock y ajustes del editor para el binario'
---

# Configuración CLI

El CLI de BASILISCO (`basilisco` / `bsk`) usa principalmente dos archivos de proyecto: `basilisco.toml` (manifiesto) y `basilisco.lock` (lockfile). La configuración del editor es aparte: el editor necesita saber qué binario ejecutar.

## Resumen

| Qué configuras | Dónde | Ejemplo |
|----------------|-------|---------|
| Metadatos y configuración del proyecto | `basilisco.toml` | nombre, versión, licencia, motor preferido |
| Estado resuelto de dependencias | `basilisco.lock` | generado/actualizado por el CLI |
| Binario que usa VS Code | `settings.json` de VS Code | `"basilisco.executable": "bsk"` |

## 1) Manifiesto del proyecto (`basilisco.toml`)

El manifiesto vive en la raíz del proyecto.

Ejemplo mínimo:

```toml
[paquete]
nombre = "mi_proyecto"
version = "0.1.0"
```

Ejemplo con metadatos adicionales (campos conocidos):

```toml
[paquete]
nombre = "mi_proyecto"
version = "0.1.0"
descripcion = "Ejemplo"
licencia = "Apache-2.0"
repositorio = "https://github.com/usuario/mi_proyecto"
```

Ejemplo de preferencia de motor (documentado):

```toml
[motor]
preferido = "vm"
```

### Comandos que suelen interactuar con el manifiesto

```bash
basilisco inicializar mi-proyecto   # crea un proyecto base
basilisco instalar                  # instala dependencias
basilisco add <paquete>             # agrega dependencia
basilisco remove <paquete>          # quita dependencia
basilisco update                    # actualiza dependencias
```

> **Importante:** el parser de manifiesto de BASILISCO 0.8.1 soporta un **subconjunto de TOML** (hay dos parsers manuales de subconjunto en el toolchain). Mantén el archivo simple y cercano a los ejemplos conocidos.

## 2) Lockfile (`basilisco.lock`)

`basilisco.lock` guarda el estado resuelto de dependencias para que el proyecto sea reproducible.

Buenas prácticas:

- Commítelo en proyectos/aplicaciones.
- No lo edites manualmente.
- Si cambias dependencias, usa el CLI (`instalar`, `add`, `remove`, `update`) y revisa el diff.

## 3) Configuración del editor (VS Code)

Esto **no** va en `basilisco.toml`. Se configura en VS Code:

```json
{
  "basilisco.executable": "bsk"
}
```

También puedes usar una ruta absoluta:

```json
{
  "basilisco.executable": "/usr/local/bin/bsk"
}
```

Notas:
- `basilisco.path` está deprecado (alias antiguo de `executable`).
- La extensión oficial es `alexandevs.basilisco` (0.3.2 publicada; 0.4.0 local no publicada).

## 4) Configuración por entorno (sistema)

El CLI depende del entorno para encontrar herramientas. Lo más importante es el `PATH`.

Comprobaciones útiles:

```bash
basilisco --version
which basilisco
basilisco doctor
```

`basilisco doctor` reporta versión, `rustc`, `cc`, `node` y target wasm detectado.

## Ejemplo de flujo completo

```bash
# Crear proyecto
basilisco inicializar demo
cd demo

# Revisar configuración
cat basilisco.toml

# Verificar entorno
basilisco doctor

# Trabajar con el código
basilisco formatear hola.bsk
basilisco analizar hola.bsk
basilisco run hola.bsk
```

## Problemas comunes

| Problema | Causa | Solución |
|----------|-------|----------|
| Error de manifiesto/dependencias (código 3) | TOML inválido o no soportado por el subconjunto | Simplifica el `basilisco.toml` y reintenta |
| VS Code no ejecuta BASILISCO | Binario no encontrado | Configura `basilisco.executable` |
| `basilisco` no aparece en terminal | `PATH` incompleto | Reinstala/ajusta PATH y abre una terminal nueva |
| Faltan herramientas reportadas por `doctor` | Entorno incompleto | Instala solo lo que tu flujo necesita |

## Ver también

- [basilisco.toml](../configuration/basilisco-toml.md)
- [Entorno](../configuration/environment.md)
- [Configuración del editor](../configuration/editor.md)
