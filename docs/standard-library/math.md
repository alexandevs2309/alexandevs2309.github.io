---
sidebar_position: 4
title: 'Matemáticas y decimales'
description: 'Referencia de matemáticas en BASILISCO 0.8.2: funciones numéricas integradas y modelo decimal de real'
---

# Matemáticas y decimales

> **Estado:** Modelo decimal de `real` documentado en el lenguaje; funciones matemáticas integradas disponibles en el prototipo 0.8.x.

## Funciones integradas

| Función | Firma | Retorna | Notas |
|---|---|---|---|
| `abs` | `abs(x)` | número | Valor absoluto. |
| `max` | `max(a, b)` | número | Máximo de dos valores. |
| `min` | `min(a, b)` | número | Mínimo de dos valores. |
| `raiz` | `raiz(x)` | `real` | Raíz cuadrada. Acepta entero/decimal/real. |
| `potencia` | `potencia(base, exp)` | número | Potencia. Para enteros con exponente entero no negativo devuelve entero; en otros casos devuelve `real`. |
| `redondear` | `redondear(x)` | `entero` | Redondeo (half away from zero). |
| `piso` | `piso(x)` | `entero` | Redondeo hacia abajo. |
| `techo` | `techo(x)` | `entero` | Redondeo hacia arriba. |

## Ejemplos

```bsk
mostrar abs(-5)
mostrar max(3, 9)
mostrar min(3, 9)
mostrar raiz(81)
mostrar potencia(2, 10)
mostrar piso(3.9)
mostrar techo(3.1)
mostrar redondear(3.5)
```

## Modelo decimal de `real`

BASILISCO usa un modelo decimal escalado para `real` (no IEEE 754) en el núcleo del lenguaje. Esto evita sorpresas comunes del binario flotante:

```bsk
mostrar 0.1 + 0.2   # 0.3
```

- La representación interna usa escala fija (6 decimales) en la implementación actual.
- La división/multiplicación aplican redondeo half-up sobre el modelo decimal.
- La división entre cero produce error de ejecución.

## Errores y notas

- **Tipos:** las funciones esperan valores numéricos; tipo incorrecto da error de tipo.
- **Desbordamiento/rango:** operaciones como `potencia` o conversiones a entero pueden fallar por desbordamiento.
- **`raiz`/`potencia` reales:** devuelven `real` (punto flotante) en los casos no enteros; tenlo en cuenta al combinar con decimal.
- **Estabilidad:** comportamiento numérico base documentado; confirma casos límite en tu versión.
