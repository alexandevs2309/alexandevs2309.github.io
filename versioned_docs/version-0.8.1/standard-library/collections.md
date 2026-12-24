---
sidebar_position: 5
title: 'Colecciones (stdlib)'
description: 'Uso práctico de colecciones en BASILISCO 0.8.1: relación con lista/arreglo, iteración, ejemplos reales y limitaciones'
---

# Colecciones (stdlib)

> **Estado:** Experimental (0.8.x)

En BASILISCO 0.8.1, el soporte de "colecciones" está principalmente ligado a las características del lenguaje para `lista<T>` y `arreglo<T, N>`, más la iteración con `para cada`. Esta página describe ese estado real sin asumir una biblioteca de colecciones amplia al estilo de otros lenguajes.

## ¿Qué hay realmente en 0.8.1?

- Tipos de colección del lenguaje: `lista<T>` y `arreglo<T, N>` (documentados como experimentales en la guía del lenguaje).
- Iteración con `para cada`.
- Acceso por índice base 0 (según la documentación del lenguaje).
- Alternativas manuales con `mientras` cuando quieras mantenerte en un subconjunto más simple.

> **Importante:** la API detallada de métodos de colecciones puede ser experimental. Usa como referencia la guía del lenguaje y la matriz de paridad; no asumas que toda operación está disponible en todos los backends.

## Ejemplo base: recorrido manual (estilo simple)

Este patrón usa solo control de flujo básico y es útil para entender el comportamiento sin depender de métodos avanzados:

```bsk
sea total = 0
sea i = 0
mientras i < 3 {
  total = total + i
  i = i + 1
}
mostrar total   # 3
```

## Listas y arreglos (estado documentado)

La guía del lenguaje de 0.8.1 documenta listas y arreglos como experimentales. Ejemplos típicos:

```bsk
# Arreglo de tamaño fijo (experimental)
var numeros: arreglo<entero, 5> = [1, 2, 3, 4, 5]
mostrar numeros[0]    # 1

# Lista (experimental)
sea valores = [1, 2, 3]
```

### Operaciones documentadas en la guía del lenguaje (experimentales)

La guía del lenguaje muestra operaciones como:

- `longitud` / `len()`
- `esta_vacia()` / `is_empty()`
- `agregar(x)` / `push(x)`
- `insertar(i, x)`
- `eliminar(i)` / `remove(i)`
- `obtener(i)` / `get(i)`
- `contiene(x)` / `contains(x)`
- `sub(inicio, fin)` / `slice(inicio, fin)`
- `invertir()` / `reverse()`
- `ordenar()` / `sort()`

Como son experimentales, verifica su disponibilidad en tu versión y backend antes de depender de ellas.

## Iteración con `para cada`

```bsk
sea frutas = ["manzana", "banana", "cereza"]

para cada fruta en frutas {
  mostrar fruta
}
```

La guía del lenguaje también menciona formas adicionales (como índice + valor) como experimentales.

## Ejemplo práctico: sumar elementos con `para cada`

```bsk
sea numeros = [1, 2, 3, 4]
sea suma = 0

para cada n en numeros {
  suma = suma + n
}

mostrar suma   # 10
```

## Limitaciones

- **Experimental:** `lista<T>` y `arreglo<T, N>` están marcados como experimentales en 0.8.1.
- **Paridad incompleta posible:** no asumas el mismo soporte en todos los motores/backends.
- **Stdlib mínima:** no hay una librería de colecciones separada y grande documentada; la funcionalidad depende del lenguaje.
- **Métodos avanzados pueden variar:** métodos funcionales o utilidades extra deben considerarse no garantizados salvo documentación explícita.
- **Fuera de perfil v0.4:** para máxima estabilidad, el perfil v0.4 es más acotado.

## Errores comunes

- **Índice fuera de rango:** la indexación es base 0; acceder a un índice inexistente es un error.
- **Asumir mutabilidad:** usar `var`/`sea` según corresponda; algunas operaciones modifican y otras devuelven nuevos valores (según la API).
- **Usar métodos no disponibles en tu backend:** confirma con `analizar` y pruebas de ejecución.
- **Confundir arreglo fijo con lista dinámica:** tienen intención distinta (`arreglo<T,N>` vs `lista<T>`).

## Notas prácticas

- Si buscas estabilidad, prefiere patrones simples (`mientras`, índices, acumuladores).
- Si usas APIs experimentales de colecciones, añade pruebas pequeñas que ejerciten exactamente las operaciones que necesitas.
- Consulta la guía del lenguaje: [Colecciones](/docs/language-guide/collections).
- Para confirmar cobertura por motor, revisa la matriz de paridad del repositorio del lenguaje.
