---
sidebar_position: 2
title: 'Entrada/salida'
description: 'E/S en BASILISCO 0.8.1: mostrar, lectura por consola y funciones de archivos disponibles en el prototipo'
---

# Entrada/salida

> **Estado:** `mostrar` forma parte del núcleo usable. La lectura de consola y la API de archivos están disponibles como prototipo/experimental en 0.8.x.

## Salida por consola

```bsk
mostrar "Hola, BASILISCO"
mostrar 0.1 + 0.2
mostrar "Resultado: " + texto(42)
```

- `mostrar` imprime una representación textual en consola.
- Para componer mensajes, usa `texto(valor)` cuando sea necesario.

## Entrada por consola (prototipo)

El prototipo expone funciones de lectura:

| Función | Uso | Descripción |
|---------|-----|-------------|
| `leer()` | `sea s = leer()` | Lee entrada (texto). |
| `leer_entero()` | `sea n = leer_entero()` | Lee un entero. |
| `leer_decimal()` / `leer_real()` | `sea x = leer_real()` | Lee un número real/decimal. |

> Nota: valida el comportamiento exacto en tu versión; la entrada interactiva depende del entorno donde ejecutes el programa.

## Archivos: API disponible en prototipo

Nombres reales disponibles en 0.8.1 (prototipo):

| Función | Uso típico | Notas |
|---------|------------|-------|
| `abrir(ruta, modo)` | `var f = abrir("a.txt", "escribir")` | Modos documentados: `"escribir"`, `"leer"`. |
| `escribir_linea(archivo, texto)` | `escribir_linea(f, "hola")` | Escribe una línea. |
| `leer_linea(archivo)` | `sea l = leer_linea(f)` | Lee una línea. |
| `leer_todo(archivo)` | `sea t = leer_todo(f)` | Lee todo el contenido. |
| `escribir(archivo, texto)` | `escribir(f, "hola")` | Escribe texto. |
| `cerrar(archivo)` | `cerrar(f)` | Cierra el handle. |
| `fin_de_archivo(archivo)` | `fin_de_archivo(f)` | Indica fin de archivo (EOF). |
| `existe_archivo(ruta)` | `existe_archivo("a.txt")` | Comprueba existencia. |
| `leer_archivo(ruta)` | `leer_archivo("a.txt")` | Lectura directa por ruta (atajo). |
| `escribir_archivo(ruta, texto)` | `escribir_archivo("a.txt", "x")` | Escritura directa por ruta (atajo). |

> **Importante:** esta API es experimental. Usa las funciones que tu versión soporta y confirma casos borde (EOF, rutas inexistentes, permisos) con pruebas pequeñas.

## Ejemplo: escribir y leer por handle

```bsk
var f = abrir("reporte.txt", "escribir")
escribir_linea(f, "Resumen semanal")
cerrar(f)

var g = abrir("reporte.txt", "leer")
mostrar leer_linea(g)
cerrar(g)
```

## Ejemplo: atajos por ruta

```bsk
escribir_archivo("nota.txt", "hola")
si existe_archivo("nota.txt") {
  mostrar leer_archivo("nota.txt")
}
```

## Limitaciones

- **Experimental:** puede cambiar en 0.8.x.
- **No es parte del perfil v0.4 estable:** trátalo como extensión del prototipo.
- **Manejo de errores/EOF:** el comportamiento de borde debe validarse en la versión instalada.
- **Sin API avanzada documentada:** no asumas seek, modo binario, directorios o locks.

## Errores comunes

- Usar modo incorrecto (`"read"/"write"` en vez de `"leer"/"escribir"`).
- Olvidar `cerrar`.
- Asumir que `leer_linea` se comporta igual en todos los casos de EOF sin probar.
- Confundir funciones de ruta (`leer_archivo`) con funciones de handle (`leer_linea`).

## Notas prácticas

```bash
basilisco analizar io.bsk
basilisco run io.bsk
```
