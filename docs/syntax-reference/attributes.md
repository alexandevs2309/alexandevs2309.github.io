---
sidebar_position: 8
title: 'Atributos'
description: 'Atributos y directivas en BASILISCO 0.8.1: sintaxis #![...] y #[...], usos conocidos y estado experimental.'
---

# Atributos

Los atributos son anotaciones que adjuntan metadatos o directivas al código. En BASILISCO 0.8.1 se usan principalmente en contextos experimentales y de control de perfil/motor.

> **Estado:** Experimental (0.8.x). La cobertura varía por motor/backend. No asumas que un atributo es aceptado por todos los backends.

## Resumen

| Forma | Uso típico | Ejemplo |
|-------|------------|---------|
| `#![...]` | Directiva de ámbito de archivo/crate | `#![perfil = "v0.4"]` |
| `#[...]` | Atributo aplicado a un ítem | `#[test]` |

## Sintaxis

### Directiva de archivo

```bsk
#![perfil = "v0.4"]
```

Se coloca al inicio del archivo y configura un comportamiento global del archivo (por ejemplo, el perfil objetivo).

### Atributo de ítem

```bsk
#[test]
funcion prueba_suma() {
  # ...
}
```

Se coloca inmediatamente antes de la declaración que anota.

## Directivas conocidas

### Perfil

```bsk
#![perfil = "v0.4"]
```

Indica que el archivo se escribe contra el subconjunto/perfil v0.4. Esto ayuda a mantener el código dentro de la superficie estable.

## Atributos conocidos (experimentales)

Los siguientes atributos aparecen en la documentación de 0.8.x. Trátalos como experimentales salvo verificación explícita:

| Atributo | Intención | Nota |
|----------|-----------|------|
| `#[test]` | Marca una función como prueba | Soporte dependiente de herramienta/motor |
| `#[inline]` | Sugerencia de inlining | No garantizado |
| `#[no_mangle]` | Conserva nombre de símbolo para interoperabilidad | Relevante en contextos FFI/nativo |

Ejemplo:

```bsk
#[inline]
funcion doble(n: entero) -> entero {
  retornar n * 2
}
```

## Compatibilidad por backend

No todos los backends aceptan los mismos atributos/directivas.

- Algunos backends (nativo/WASM) pueden rechazar subconjuntos no soportados.
- El diagnóstico puede reportarse como error de soporte de característica.
- Verifica antes de depender de un atributo en CI o compilación multi-backend.

```bash
basilisco analizar archivo.bsk
```

## Buenas prácticas

- Usa atributos solo cuando tengan un efecto real en tu flujo.
- Prefiere el perfil estable (`v0.4`) para código de producción.
- Documenta por qué un atributo es necesario.
- No uses atributos experimentales para declarar una API como estable.
- Prueba con el mismo motor/backend que usará producción.

## Errores comunes

| Caso | Problema | Corrección |
|------|----------|------------|
| Atributo mal ubicado | No está justo antes del ítem | Mueve `#[...]` encima de la declaración |
| Asumir soporte universal | Falla en nativo/WASM | Verifica con `basilisco analizar` |
| Usar atributo desconocido | Error de compilación/análisis | Revisa la sintaxis y soporte de 0.8.1 |
| Confundir `#![...]` con `#[...]` | Alcance incorrecto | `#![...]` es de archivo; `#[...]` es de ítem |

## Diagnóstico recomendado

Cuando un atributo falle:

1. Ejecuta `basilisco analizar` sobre el archivo.
2. Confirma el motor/backend objetivo.
3. Reduce el ejemplo al mínimo reproducible.
4. Si el atributo no es esencial, elimínalo para mantener compatibilidad con v0.4.

## Ver también

- [Referencia de sintaxis](./index.md)
- [Guía avanzada](../language-guide/advanced)
- [Solución de problemas](../troubleshooting/common-errors)
