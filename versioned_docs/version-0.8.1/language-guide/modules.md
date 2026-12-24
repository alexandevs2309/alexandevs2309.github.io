---
sidebar_position: 7
title: 'Módulos'
description: 'Organización de código en BASILISCO: imports con usar, visibilidad con publico, manifiesto, lockfile y buenas prácticas.'
---

# Módulos

Los módulos permiten dividir un programa en archivos y paquetes reutilizables. En BASILISCO, un archivo `.bsk` es una unidad de código que puede exportar símbolos y ser importada por otros.

## Conceptos básicos

- **Módulo**: normalmente un archivo `.bsk`.
- **Paquete**: proyecto con manifiesto `basilisco.toml`.
- **Importación**: `usar` trae un módulo o símbolos a otro archivo.
- **Exportación**: `publico` hace visible un símbolo fuera del módulo.

## Estructura recomendada

```text
mi_proyecto/
├── basilisco.toml
├── basilisco.lock
├── main.bsk
└── lib/
    ├── matematicas.bsk
    └── textos.bsk
```

Ejemplo de responsabilidades:

- `main.bsk`: punto de entrada.
- `lib/`: módulos internos del proyecto.
- `basilisco.toml`: metadatos y dependencias.
- `basilisco.lock`: versiones/hashes resueltos.

## `usar` — importar módulos

### Importar con alias

Es la forma más clara para evitar colisiones de nombres.

```bsk
# main.bsk
usar "lib/matematicas.bsk" como mate

mostrar mate.sumar(2, 3)
# => 5
```

### Importar símbolos específicos

Útil cuando solo necesitas algunos nombres.

```bsk
usar "lib/matematicas.bsk" { sumar, restar, PI }

mostrar sumar(10, 5)  # => 15
mostrar PI
```

Ventajas:

- código más corto en el punto de uso,
- deja claro qué dependes del módulo.

Riesgo:

- colisiones de nombres si importas símbolos con el mismo nombre desde varios módulos.

### Importar todo (wildcard, experimental)

```bsk
# Experimental
usar "lib/matematicas.bsk" *
```

No se recomienda en código de mantenimiento largo porque oculta el origen de los símbolos.

## `publico` — visibilidad

Por defecto, los símbolos de un módulo son **privados**. Para exponer una función, constante o tipo, márcalo con `publico`.

```bsk
# lib/matematicas.bsk

publico const PI = 3.14159265359

publico funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}

funcion helper_interno(x: entero) -> entero {
  retornar x * 2
}
```

En este ejemplo:

- `PI` y `sumar` pueden usarse desde otros módulos.
- `helper_interno` solo es visible dentro de `matematicas.bsk`.

### Qué conviene exportar

- La API que quieres mantener estable.
- Funciones y constantes con nombre claro.
- Tipos que forman parte del contrato del módulo.

Qué conviene mantener privado:

- detalles de implementación,
- helpers temporales,
- funciones cuyo nombre/forma puede cambiar.

## Re-exportar

Un módulo puede importar y volver a exportar símbolos para crear un punto de entrada único ("preludio").

```bsk
# lib/preludio.bsk
publico usar "matematicas.bsk" { sumar, restar, PI }
publico usar "textos.bsk" { mayusculas, minusculas }
```

```bsk
# main.bsk
usar "lib/preludio.bsk" como prel

mostrar prel.sumar(1, 2)
```

Esto simplifica la API pública del paquete.

## Rutas de importación

| Forma | Significado típico |
|-------|--------------------|
| `"./archivo.bsk"` | Ruta relativa al archivo actual |
| `"archivo.bsk"` | Ruta relativa al contexto del paquete/módulo |
| `"carpeta/modulo.bsk"` | Ruta dentro del proyecto |
| `"paquete/modulo.bsk"` | Módulo dentro de `paquetes/` o dependencia |
| `"@nombre/modulo.bsk"` | Dependencia externa (cuando aplique al registro/flujo) |

Recomendaciones:

- Usa rutas claras y estables.
- Mantén nombres de archivo en `snake_case`.
- Evita cadenas de imports relativos profundos (`../../../...`) cuando puedas estructurar el paquete.

## `basilisco.toml` — manifiesto

El manifiesto define metadatos del paquete y sus dependencias.

```toml
[paquete]
nombre = "mi_proyecto"
version = "1.0.0"
descripcion = "Mi proyecto BASILISCO"
autores = ["Tu Nombre <tu@email.com>"]
licencia = "Apache-2.0"

[dependencias]
# Dependencias locales (rutas relativas)
# utils = { ruta = "../utils" }

# Dependencias de registro remoto (experimental)
# http = { version = "^1.0", registro = "oficial" }

[perfil]
objetivo = "v0.4"

[motor]
preferido = "vm"
```

Campos prácticos:

- `[paquete]`: identidad del proyecto.
- `[dependencias]`: qué necesita para compilar/ejecutar.
- `[perfil]`: perfil objetivo (por ejemplo `v0.4`).
- `[motor]`: preferencia de motor (`vm` por defecto recomendado).

## `basilisco.lock` — lockfile

`basilisco.lock` captura la resolución exacta de dependencias.

- Se genera/actualiza con `basilisco instalar`.
- Ayuda a reproducir builds.
- Debe versionarse (commit) en proyectos de aplicación.

```bash
basilisco instalar
basilisco paquetes
```

## Ciclos de importación

BASILISCO detecta ciclos de importación y los rechaza.

```bsk
# a.bsk
usar "b.bsk" como b

# b.bsk
usar "a.bsk" como a
# Error: ciclo de importación detectado
```

### Cómo romper un ciclo

- Extrae tipos/funciones comunes a un tercer módulo (`comun.bsk`).
- Invierte dependencias: que un módulo de alto nivel dependa de uno de bajo nivel.
- Pasa datos por parámetros en vez de importar estado global.

## Efectos secundarios al importar

Si un módulo ejecuta código de nivel superior, ese código se ejecutará al importarlo. Esto puede sorprender.

```bsk
# modulo.bsk
mostrar "módulo cargado"  # efecto secundario al importar

publico funcion suma(a: entero, b: entero) -> entero {
  retornar a + b
}
```

Recomendación: evita efectos secundarios en la carga del módulo; expone funciones y deja que el punto de entrada decida qué ejecutar.

## Errores comunes

- **Ruta incorrecta**: el módulo no se encuentra o se importa otro archivo distinto al esperado.
- **Olvidar `publico`**: el símbolo existe pero no se exporta.
- **Nombres ambiguos**: dos imports exponen el mismo nombre; usa alias.
- **Ciclos**: dos módulos se importan mutuamente.
- **Depender de wildcard**: dificulta saber de dónde sale un símbolo.

## Buenas prácticas

- Un módulo = una responsabilidad clara.
- Exporta poco y con intención.
- Usa alias consistentes (`mate`, `txt`, `fs`).
- Re-exporta desde un `preludio.bsk` si el paquete tiene muchos módulos.
- Mantén `basilisco.toml` y `basilisco.lock` coherentes.
- Prefiere dependencias locales/rutas claras en 0.8.1; trata registro remoto como experimental.

## Estado actual

| Característica | Estado | Notas |
|----------------|--------|-------|
| `usar` con alias | ✅ Estable | Forma recomendada |
| `usar` con símbolos específicos | ✅ Estable | Útil para APIs pequeñas |
| `publico` | ✅ Estable | Controla API exportada |
| Re-exportar con `publico usar` | ✅ Estable | Patrón de preludio |
| `basilisco.toml` | ✅ Estable | Manifiesto base |
| `basilisco.lock` | ✅ Estable | Resolución reproducible |
| Detección de ciclos | ✅ Estable | Se rechazan |
| `usar *` (wildcard) | ⚠️ Experimental | Evitar en código crítico |
| Dependencias de registro remoto | ⚠️ Experimental | No asumir flujo productivo |