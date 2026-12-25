---
sidebar_position: 4
title: 'Matemáticas y decimales'
description: 'Modelo numérico de BASILISCO 0.8.1: entero, decimal exacto de escala 9 y real binario (f64), con ejemplos verificados'
---

# Matemáticas y decimales

> **Estado:** Estable (perfil v0.4) para el modelo decimal documentado. Las funciones matemáticas integradas están disponibles en el prototipo 0.8.x.

BASILISCO tiene tres tipos numéricos distintos:

- **`entero`** (`i64`): entero con signo de 64 bits; el desbordamiento es error.
- **`decimal`** (`DECIMAL(28,9)`): escala fija 9, aritmética exacta dentro del rango. Los literales con punto y **sin** exponente son `decimal` (`42.5`, `0.1`).
- **`real`** (`f64`, IEEE-754 binario): los literales **con** exponente son `real` (`1e10`, `2.5e-3`, `0.1e0`), con los artefactos propios del punto flotante binario.

Son tipos distintos sin conversión implícita al asignar: `var r: real = 3.14` falla con E1004 (se esperaba `real`, se obtuvo `decimal`).

## Decimal exacto vs. real binario (verificado)

```bsk
mostrar 0.1 + 0.2       # 0.3                   (decimal: exacto)
mostrar 0.1e0 + 0.2e0   # 0.30000000000000004   (real f64: binario)
```

## Aritmética básica

```bsk
mostrar 1.5 + 2.25       # 3.75
mostrar 5.0 - 2.5        # 2.5
mostrar 0.2 * 0.2        # 0.04
mostrar 1.0 / 4.0        # 0.25
```

## Funciones matemáticas integradas

El prototipo expone funciones matemáticas nativas (builtins). Nombres según la implementación actual:

| Función | Firma (uso) | Descripción |
|---------|-------------|-------------|
| `abs(x)` | `abs(entero|decimal|real)` | Valor absoluto. |
| `max(a, b)` | `max(entero|decimal|real, ...)` | Mayor de dos valores. |
| `min(a, b)` | `min(entero|decimal|real, ...)` | Menor de dos valores. |
| `raiz(x)` | `raiz(decimal|real)` | Raíz cuadrada. |
| `potencia(base, exp)` | `potencia(base, exponente)` | Potencia. |
| `redondear(x)` | `redondear(decimal|real)` | Redondeo. |
| `piso(x)` | `piso(decimal|real)` | Redondeo hacia abajo. |
| `techo(x)` | `techo(decimal|real)` | Redondeo hacia arriba. |

> **Nota:** las firmas exactas y validaciones de tipo siguen el comportamiento del prototipo 0.8.1. Si un caso límite importa para tu programa, compruébalo con `basilisco analizar` y un ejemplo pequeño.

### Ejemplos

```bsk
mostrar abs(-10)
mostrar max(3, 9)
mostrar min(3, 9)
mostrar raiz(9.0)
mostrar potencia(2.0, 3.0)
mostrar redondear(3.6)
mostrar piso(3.9)
mostrar techo(3.1)
```

## Conversiones numéricas relacionadas

Para convertir texto a número, el lenguaje/prototipo también expone:

- `a_entero(texto)` — convierte texto a entero.
- `a_decimal(texto)` / `a_real(texto)` — convierte texto a real/decimal.
- `texto(valor)` — convierte un valor a texto.

```bsk
sea n = a_entero("42")
sea x = a_real("3.14")
mostrar n
mostrar x
mostrar texto(n)
```

## Limitaciones

- **`decimal` no es binario, pero `real` sí:** `0.1 + 0.2` (decimal) da `0.3` exacto; `0.1e0 + 0.2e0` (real) da `0.30000000000000004`.
- **Modelo decimal, no matemática simbólica:** la precisión depende de la representación decimal escalada.
- **Superficie matemática acotada:** no hay trigonometría, logaritmos ni funciones estadísticas integradas documentadas como stdlib en 0.8.1.
- **Para C/libm:** si necesitas funciones de C, usa [FFI](./ffi.md) (experimental).

## Errores comunes

- **Confundir `decimal` con `real`:** `var r: real = 3.14` falla (E1004); usa `3.14e0` o `a_real("3.14")`. Y `entero(x)` no es una función: no existe conversión con ese nombre.
- **Confundir `real` con `entero`:** son tipos distintos.
- **No validar conversiones:** `a_entero("abc")` falla; valida la entrada.
- **Divisiones problemáticas:** prueba divisiones con escala o periodicidad antes de depender de ellas.

## Notas prácticas

- Usa `decimal` para valores exactos (dinero, medidas) y `real` cuando necesitas exponentes/magnitudes `f64`.
- Si comparas motores, VM y Tree-Walk deben coincidir en el subconjunto soportado.
- Valida con:

```bash
basilisco analizar math.bsk
basilisco run math.bsk
```
