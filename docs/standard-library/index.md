---
sidebar_position: 1
title: 'Biblioteca estándar'
description: 'Panorama honesto y detallado de la biblioteca estándar de BASILISCO 0.8.2: qué existe, estado por área y cómo usarla sin asumir APIs'
---

# Biblioteca estándar

> **Estado:** Experimental (0.8.x) · en crecimiento

La biblioteca estándar de BASILISCO 0.8.2 cubre un conjunto **acotado pero real** de capacidades del prototipo. No intenta imitar la amplitud de lenguajes maduros; en cambio, expone funciones integradas (builtins) útiles para el núcleo y para experimentación.

En la práctica, lo disponible hoy se reparte entre:

- **Salida/consola**: `mostrar`.
- **Entrada por consola (prototipo)**: `leer`, `leer_entero`, `leer_decimal`, `leer_real`.
- **Texto y conversión**: `texto`, `longitud`, `contiene`, `empieza_con`, `termina_con`, `es_vacio`, `mayusculas`, `minusculas`, `recortar`, `reemplazar`, `subcadena`, `dividir`, `unir`, `repetir`, `posicion`, `a_entero`, `a_decimal`, `a_real`.
- **Colecciones/utilidades**: `longitud`, `agregar`, `eliminar`, `invertir`, `ordenar`, `map`, `filtrar`, `reducir`, `posicion` (según tipo/contexto).
- **Archivos (prototipo)**: `abrir`, `escribir_linea`, `leer_linea`, `leer_todo`, `escribir`, `cerrar`, `fin_de_archivo`, `existe_archivo`, `leer_archivo`, `escribir_archivo`.
- **Matemáticas**: `abs`, `max`, `min`, `raiz`, `potencia`, `redondear`, `piso`, `techo` (y modelo decimal de `real`).
- **Concurrencia (experimental, VM/Tree-Walk)**: `iniciar_tarea`, `esperar_tarea`, `cancelar_tarea`, `esperar_todas_tareas`, `crear_canal`, `enviar`, `recibir` (con timeout opcional en ms), `cerrar_canal`.
- **FFI C (experimental)**: `cargar_ffi`, `llamar_ffi`, `descargar_ffi`.
- **JSON/HTTP/fecha (prototipo, según build)**: funciones como `json_*`, `http_*`, `ahora/fecha_actual/formatear_fecha` existen en el runtime; su madurez puede variar.

> **Nota de honestidad:** la presencia de un nombre en el runtime no implica API estable. La referencia más segura es el código de `nexo` + pruebas de tu versión instalada.

## Principios

- **Explícito:** mejor una capacidad pequeña y clara que una API amplia pero inestable.
- **Sin magia oculta:** no se documentan comportamientos que no estén soportados por el repositorio/prototipo.
- **Evolución controlada:** las áreas marcadas como experimentales pueden cambiar.

## Estado por área

| Área | Estado | Qué esperar |
|------|--------|-------------|
| Consola / mostrar | Núcleo usable | Salida básica con `mostrar`. |
| Entrada por consola | Experimental | `leer*` disponible en prototipo; depende del entorno. |
| Texto/conversión | Prototipo usable | Funciones integradas comunes disponibles; detalles de borde a validar. |
| Colecciones | Prototipo | Operaciones básicas/funcionales disponibles; no es una stdlib de colecciones completa. |
| Archivos | Experimental | API de archivos/atajos por ruta disponible en prototipo. |
| Matemáticas/decimal | Parcialmente estable | Modelo decimal de `real` documentado; builtins matemáticos disponibles. |
| Concurrencia | Experimental | Funciones del runtime, no semántica final certificada. |
| FFI (C) | Experimental / frágil | Puente mínimo para C; ver límites. |
| JSON/HTTP/fecha | Experimental | Presentes en prototipo; validar por versión/caso de uso. |

## Cómo usar la stdlib (forma segura)

```bsk
mostrar "hola"
mostrar longitud("hola")
mostrar mayusculas("basilisco")
```

```bsk
# Archivos (prototipo)
escribir_archivo("nota.txt", "hola")
si existe_archivo("nota.txt") {
  mostrar leer_archivo("nota.txt")
}
```

## Si necesitas algo que no está aquí

1. Revisa si el lenguaje ya lo resuelve con sintaxis/builtins.
2. Revisa los módulos `std/` del repo (si aplican a tu flujo).
3. Para funciones C existentes, evalúa [FFI](./ffi.md) (experimental).
4. Si no existe, trátalo como limitación actual y repórtalo/propónlo en el repo.

## Páginas de esta sección

- [Entrada/salida](./io.md)
- [Texto](./text.md)
- [Matemáticas y decimales](./math.md)
- [Colecciones](./collections.md)
- [Concurrencia (visión)](./concurrency.md)
- [FFI (visión)](./ffi.md)
- [JSON, HTTP y fecha](./json-http-fecha.md)
