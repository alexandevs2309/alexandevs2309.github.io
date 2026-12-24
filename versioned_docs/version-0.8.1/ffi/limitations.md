---
sidebar_position: 4
title: 'Limitaciones FFI'
description: 'Limitaciones y errores E1070–E1082 de la FFI de BASILISCO 0.8.1: sin callbacks/structs/variadics/sandbox y rechazo en nativo/WASM'
---

# Limitaciones FFI

> **Estado:** Experimental — fuera de garantía

La FFI de BASILISCO 0.8.1 es un puente C mínimo. Su valor es permitir llamadas simples a bibliotecas nativas; su límite es igualmente claro: no cubre casos avanzados de interoperabilidad ni ofrece aislamiento.

## Resumen rápido

| Capacidad | Estado en 0.8.1 |
|---|---|
| Cargar/llamar/descargar biblioteca C | Soportado (experimental) |
| Tipos escalares (`entero`, `real`) y `texto` | Soportado |
| Callbacks | No soportado |
| Structs C | No soportado |
| Funciones variádicas | No soportado |
| Punteros opacos | No soportado |
| Buffers crudos | No soportado |
| Sandbox | No existe |
| FFI en nativo/WASM | Rechazada (BAS-7124) |

## 1. Sin callbacks

No puedes pasar una función BASILISCO a C como callback.

**Implicación:** APIs C que dependen de callbacks (ordenamiento con comparador, handlers, iteradores con callback) no se pueden usar directamente.

## 2. Sin structs

No hay mapeo de structs C en la frontera.

**Implicación:** APIs que reciben o devuelven structs no son compatibles con este subconjunto.

## 3. Sin variadics

No se soportan funciones C variádicas (estilo `printf`).

**Implicación:** debes usar funciones de firma fija.

## 4. Sin punteros opacos ni buffers crudos

No hay soporte para manejar punteros opacos arbitrarios ni buffers de memoria crudos desde BASILISCO.

**Implicación:** APIs que requieren handles opacos manuales, alloc/free del llamador o buffers binarios quedan fuera.

## 5. Sin sandbox

La FFI ejecuta código nativo en el **mismo proceso** que el runtime.

**Riesgos:**

- fallos de memoria en C pueden tumbar el proceso completo;
- código nativo malicioso o con bugs puede comprometer el entorno;
- una firma mal declarada puede provocar comportamiento indefinido.

**Mitigación práctica:** usa solo bibliotecas confiables, revisa firmas y prueba aislado.

## 6. Backends nativo/WASM rechazan FFI

Los backends nativo y WASM no soportan FFI en 0.8.1. El rechazo está identificado por **BAS-7124**.

**Implicación:** si tu programa depende de FFI, no lo ejecutes/compiles en esas rutas.

## Errores FFI (E1070–E1082)

Los errores de FFI están codificados en el rango **E1070–E1082**. La documentación de 0.8.1 los trata como un rango reservado para fallos de FFI.

Casos esperables (a alto nivel):

- biblioteca no encontrada o no cargable;
- símbolo no encontrado;
- problemas de llamada/tipos en la frontera.

Cuando veas un error E1070–E1082:

1. Revisa el nombre de la biblioteca.
2. Revisa el nombre exacto del símbolo.
3. Revisa aridad y tipos (argumentos y retorno).
4. Confirma que la función está dentro del subconjunto soportado (sin variadics/callbacks/structs).

## Verificación previa

Antes de distribuir o ejecutar en CI, analiza el archivo:

```bash
# terminal
basilisco analizar con_ffi.bsk
```

`analizar` ayuda a detectar problemas temprano. También sirve como verificación básica antes de compartir código que depende de FFI.

## Lista de verificación

- [ ] La biblioteca existe en el sistema destino.
- [ ] El símbolo C existe y su nombre es correcto.
- [ ] La firma usa solo `entero`, `real` o `texto`.
- [ ] No necesito callbacks, structs, variadics, punteros opacos ni buffers.
- [ ] Entiendo que no hay sandbox.
- [ ] No estoy apuntando a nativo/WASM.

## Errores comunes

- **Intentar “envolver” una API C compleja**: si la API requiere structs/callbacks, el subconjunto actual no alcanza.
- **Asumir portabilidad a WASM/nativo**: FFI es rechazada allí (BAS-7124).
- **Ignorar el rango E1070–E1082**: son señales de contrato FFI roto, no fallos aleatorios.
- **Tratar FFI como segura**: sin sandbox, cualquier bug nativo afecta al proceso.
- **No analizar antes de distribuir**: `basilisco analizar` es un paso mínimo.

## Ver también

- [FFI](./index.md)
- [ABI C](./c-abi.md)
- [Tipos FFI](./types.md)
