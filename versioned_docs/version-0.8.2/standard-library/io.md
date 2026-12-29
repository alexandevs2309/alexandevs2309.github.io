---
sidebar_position: 2
title: 'Entrada/salida'
description: 'Referencia de E/S en BASILISCO 0.8.2: consola, archivos por handle y atajos por ruta, con firmas y errores base'
---

# Entrada/salida

> **Estado:** `mostrar` es núcleo usable. Entrada por consola y archivos existen en el prototipo 0.8.x. En wasm32, las operaciones de archivo no están disponibles (`NoSoportado`).

## Consola

### Salida

| Función | Firma | Retorna | Notas |
|---|---|---|---|
| `mostrar` | `mostrar(valor)` | `nulo` | Imprime representación textual en consola. |

```bsk
mostrar "Hola, BASILISCO"
mostrar "Resultado: " + texto(42)
```

### Entrada (prototipo)

| Función | Firma | Retorna | Errores / notas |
|---|---|---|---|
| `leer` | `leer()` | `texto` | Lee una línea de stdin (sin el salto de línea final). |
| `leer_entero` | `leer_entero()` | `entero` | Error `EntradaInvalida` si no parsea como entero. |
| `leer_decimal` | `leer_decimal()` | `decimal` | Error `EntradaInvalida` si no parsea como decimal. |
| `leer_real` | `leer_real()` | `real` | Error `EntradaInvalida` si no parsea como real. |

## Archivos por ruta (atajos)

| Función | Firma | Retorna | Errores / notas |
|---|---|---|---|
| `existe_archivo` | `existe_archivo(ruta)` | `lógico` | `ruta` debe ser texto. Valida ruta (seguridad de ruta). |
| `leer_archivo` | `leer_archivo(ruta)` | `texto` | Lee todo el archivo. Errores: `ArchivoNoEncontrado`, `PermisosDenegados`, `ErrorDeArchivo`. |
| `escribir_archivo` | `escribir_archivo(ruta, contenido)` | `nulo` | Escribe contenido (texto). Errores: `PermisosDenegados`, `ErrorDeArchivo`. |

```bsk
escribir_archivo("nota.txt", "hola")
si existe_archivo("nota.txt") {
  mostrar leer_archivo("nota.txt")
}
```

## Archivos por handle

| Función | Firma | Retorna | Errores / notas |
|---|---|---|---|
| `abrir` | `abrir(ruta, modo)` | `archivo` (handle) | `modo`: `"leer"`, `"escribir"` (crea/trunca) o `"agregar"` (append). Modo inválido / archivo no encontrado / permisos / error de archivo. |
| `leer_linea` | `leer_linea(archivo)` | `texto`/según estado | Lee una línea del handle abierto en modo lectura. Error si archivo cerrado o modo incompatible. |
| `leer_todo` | `leer_todo(archivo)` | `texto` | Lee todo el contenido desde el handle. |
| `escribir` | `escribir(archivo, texto)` | `nulo` | Escribe texto en handle abierto para escritura/agregar. |
| `escribir_linea` | `escribir_linea(archivo, texto)` | `nulo` | Escribe una línea. |
| `cerrar` | `cerrar(archivo)` | `nulo` | Cierra el handle. |
| `fin_de_archivo` | `fin_de_archivo(archivo)` | `lógico` | Indica EOF en handle de lectura. |

```bsk
var f = abrir("reporte.txt", "escribir")
escribir_linea(f, "Resumen semanal")
cerrar(f)

var g = abrir("reporte.txt", "leer")
mostrar leer_linea(g)
cerrar(g)
```

## Errores comunes

- Usar modo inválido (modos válidos: `"leer"`, `"escribir"`, `"agregar"`).
- Olvidar `cerrar` un handle.
- Leer con handle abierto en modo escritura (o escribir en modo lectura).
- Asumir soporte de archivos en wasm32 (no disponible).

## Notas

- Las rutas se validan por seguridad (`validar_ruta_archivo`).
- API de prototipo: valida casos borde (EOF, rutas inexistentes, permisos) en tu versión.
