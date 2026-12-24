---
sidebar_position: 4
title: 'Matemáticas y decimales'
description: 'Modelo numérico de BASILISCO 0.8.1: decimal escalado para real, funciones matemáticas integradas y ejemplos reales'
---

# Matemáticas y decimales

> **Estado:** Estable (perfil v0.4) para el modelo decimal documentado. Las funciones matemáticas integradas están disponibles en el prototipo 0.8.x.

BASILISCO representa el tipo `real` como **decimal escalado** (un entero multiplicado por una potencia de 10). Este diseño evita los errores típicos del punto flotante binario en cálculos decimales comunes.

## Qué significa "decimal escalado"

En lugar de almacenar `0.1` como un binario aproximado (como hacen muchos lenguajes con IEEE-754 binario), BASILISCO usa una representación decimal exacta para los valores que maneja en este modelo.

```bsk
mostrar 0.1 + 0.2   # 0.3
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
| `abs(x)` | `abs(entero|real)` | Valor absoluto. |
| `max(a, b)` | `max(entero|real, entero|real)` | Mayor de dos valores. |
| `min(a, b)` | `min(entero|real, entero|real)` | Menor de dos valores. |
| `raiz(x)` | `raiz(real/entero)` | Raíz cuadrada. |
| `potencia(base, exp)` | `potencia(base, exponente)` | Potencia. |
| `redondear(x)` | `redondear(real)` | Redondeo. |
| `piso(x)` | `piso(real)` | Redondeo hacia abajo. |
| `techo(x)` | `techo(real)` | Redondeo hacia arriba. |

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

- **No es IEEE-754 binario:** no esperes artefactos binarios como `0.30000000000000004`.
- **Modelo decimal, no matemática simbólica:** la precisión depende de la representación decimal escalada.
- **Superficie matemática acotada:** no hay trigonometría, logaritmos ni funciones estadísticas integradas documentadas como stdlib en 0.8.1.
- **Para C/libm:** si necesitas funciones de C, usa [FFI](./ffi.md) (experimental).

## Errores comunes

- **Esperar redondeo binario:** los tests mentales de float binario no aplican.
- **Confundir `real` con `entero`:** son tipos distintos.
- **No validar conversiones:** `a_entero("abc")` falla; valida la entrada.
- **Divisiones problemáticas:** prueba divisiones con escala o periodicidad antes de depender de ellas.

## Notas prácticas

- Usa `real` para valores decimales donde la expectativa humana importa.
- Si comparas motores, VM y Tree-Walk deben coincidir en el subconjunto soportado.
- Valida con:

```bash
basilisco analizar math.bsk
basilisco run math.bsk
```
