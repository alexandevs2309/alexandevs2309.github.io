---
sidebar_position: 4
title: 'Control de flujo'
description: 'Condicionales, bucles, retorno y construcciones de control en BASILISCO 0.8.1, con estado estable/experimental.'
---

# Control de flujo

Esta página describe cómo controlar la ejecución de un programa en BASILISCO: condicionales, bucles, retorno temprano y construcciones experimentales como `para cada`, `coincidir` e `intentar/rescatar`.

## Resumen rápido

| Construcción | Uso | Estado 0.8.1 |
|--------------|-----|--------------|
| `si` / `sino` / `sino si` | Ejecutar por condición | ✅ Estable |
| `mientras` | Repetir mientras una condición sea verdadera | ✅ Estable |
| `retornar` | Salir de una función (con o sin valor) | ✅ Estable |
| `para cada` | Iterar sobre colecciones/rangos | ⚠️ Experimental |
| `romper` / `continuar` | Controlar bucles | ⚠️ Experimental |
| `coincidir` | Pattern matching | ⚠️ Experimental |
| `intentar` / `rescatar` | Manejo de errores | ⚠️ Experimental |

## Condicionales `si` / `sino` / `sino si`

### Forma básica

```bsk
sea puntuacion = 85

si puntuacion >= 90 {
  mostrar "Excelente"
} sino si puntuacion >= 70 {
  mostrar "Bueno"
} sino {
  mostrar "Necesita mejora"
}
# => Bueno
```

Reglas:

- La condición debe evaluarse a un valor `booleano` (`verdadero` o `falso`).
- Los bloques se delimitan con `{ ... }`.
- Puedes encadenar múltiples ramas con `sino si`.

### Condición booleana explícita

BASILISCO favorece condiciones explícitas. Evita asumir "truthiness" implícita de números, texto o `nulo`.

```bsk
sea cantidad = 0

# Recomendado: comparación explícita
si cantidad == 0 {
  mostrar "Sin elementos"
}
```

### Anidación

```bsk
sea edad = 20
sea tiene_permiso = verdadero

si edad >= 18 {
  si tiene_permiso {
    mostrar "Acceso concedido"
  } sino {
    mostrar "Falta permiso"
  }
} sino {
  mostrar "Menor de edad"
}
```

Si el anidamiento crece demasiado, extrae la lógica a una función.

### `si` como expresión (forma condicional con valor)

En algunos contextos puede usarse una forma condicional que produce un valor. Úsala cuando mejore la claridad y ambas ramas devuelvan valores compatibles.

```bsk
sea puntuacion = 85
sea resultado = si puntuacion >= 60 {
  "Aprobado"
} sino {
  "Reprobado"
}

mostrar resultado
# => Aprobado
```

Recomendación: si la expresión se vuelve difícil de leer, vuelve a la forma con bloques y asignación.

## Bucle `mientras`

`mientras` repite un bloque mientras la condición sea verdadera.

```bsk
sea i = 0
mientras i < 5 {
  mostrar i
  i = i + 1
}
# => 0
# => 1
# => 2
# => 3
# => 4
```

### Patrón: contador

```bsk
sea i = 1
sea acumulado = 0

mientras i <= 4 {
  acumulado = acumulado + i
  i = i + 1
}

mostrar acumulado  # => 10
```

### Patrón: búsqueda con bandera

```bsk
funcion contiene_cero(valores: lista<entero>) -> booleano {
  sea i = 0
  mientras i < valores.longitud {
    si valores[i] == 0 {
      retornar verdadero
    }
    i = i + 1
  }
  retornar falso
}
```

> **Nota:** El ejemplo anterior usa listas e indexación, que son experimentales en 0.8.1. Para lógica de núcleo estable, prefiere estructuras y patrones soportados por tu objetivo de perfil.

### Evitar bucles infinitos

Un bucle infinito ocurre si la condición nunca pasa a falso.

```bsk
# Peligro: bucle infinito
# mientras verdadero {
#   mostrar "nunca termina"
# }
```

Asegura siempre:

- una condición de salida,
- un cambio de estado dentro del bucle,
- o un `retornar`/`romper` (este último es experimental).

## `para cada` (experimental)

`para cada` itera sobre elementos de una colección o rango.

```bsk
sea frutas = ["manzana", "banana", "cereza"]

para cada fruta en frutas {
  mostrar fruta
}
# => manzana
# => banana
# => cereza
```

### Con índice (experimental)

```bsk
sea frutas = ["manzana", "banana", "cereza"]

para cada i, fruta en frutas {
  mostrar texto(i) + ": " + fruta
}
```

Notas:

- `para cada` es **experimental** en 0.8.1.
- La disponibilidad de la forma con índice puede variar por motor; en VM es donde hay mayor cobertura.
- Prefiere `mientras` cuando necesites máxima compatibilidad con el perfil estable.

## Rangos (experimental)

Los rangos expresan secuencias numéricas.

```bsk
# Inclusivo: 1..=5 => 1,2,3,4,5
para cada i en 1..=5 {
  mostrar i
}

# Exclusivo: 0..5 => 0,1,2,3,4
para cada i en 0..5 {
  mostrar i
}
```

Consideraciones:

- Los rangos están marcados como experimentales en 0.8.1.
- Úsalos con `para cada` cuando tu objetivo sea la VM y aceptes el estado experimental.
- Para código estrictamente estable, usa `mientras` con contador.

## `romper` y `continuar` (experimental)

### `romper`

Sale del bucle actual.

```bsk
para cada i en 1..=10 {
  si i == 5 {
    romper
  }
  mostrar i
}
# => 1 2 3 4
```

### `continuar`

Salta a la siguiente iteración.

```bsk
para cada i en 1..=5 {
  si i == 3 {
    continuar
  }
  mostrar i
}
# => 1 2 4 5
```

Notas:

- Ambas son experimentales en 0.8.1.
- En bucles anidados, afectan al bucle más interno.

## `coincidir` (pattern matching, experimental)

`coincidir` permite seleccionar una rama según la forma/valor de una expresión.

```bsk
tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }

funcion area(forma: Forma) -> real {
  coincidir forma {
    caso Circulo { radio } => 3.14159 * radio * radio
    caso Rectangulo { ancho, alto } => ancho * alto
  }
}
```

### Patrones comunes

| Patrón | Ejemplo | Uso |
|--------|---------|-----|
| Literal | `caso 0 => ...` | Coincide con un valor exacto |
| Variable | `caso x => ...` | Captura el valor |
| Comodín | `caso _ => ...` | Coincide con cualquier caso |
| Rango | `caso 1..=10 => ...` | Coincide por rango (experimental) |
| Desestructuración | `caso Punto { x, y } => ...` | Extrae campos |
| Guarda | `caso x si x > 0 => ...` | Añade condición extra |

```bsk
funcion clasificar(n: entero) -> texto {
  retornar coincidir n {
    caso 0 => "cero"
    caso 1 => "uno"
    caso _ => "otro"
  }
}
```

Estado:

- `coincidir` es experimental.
- La cobertura de patrones avanzados (guardas, desestructuración anidada) es mejor en VM y más limitada en otros motores.
- Ver [Avanzado](./advanced.md) para structs/enums.

## `intentar` / `rescatar` (experimental)

Permite capturar errores en tiempo de ejecución.

```bsk
funcion dividir(a: real, b: real) -> real {
  si b == 0.0 {
    error "División por cero"
  }
  retornar a / b
}

intentar {
  sea resultado = dividir(10.0, 0.0)
  mostrar resultado
} rescatar e {
  mostrar "Error: " + e
}
```

Notas:

- Esta construcción es experimental en 0.8.1.
- La forma exacta del objeto de error y la cobertura por motor se detallan en [Manejo de errores](./error-handling.md).
- Usa `intentar/rescatar` en bordes (E/S, FFI, parsing), no como control de flujo normal.

## `retornar`

`retornar` termina la ejecución de la función actual.

### Retorno con valor

```bsk
funcion doble(x: entero) -> entero {
  retornar x * 2
}
```

### Retorno temprano

```bsk
funcion dividir_seguro(a: entero, b: entero) -> entero {
  si b == 0 {
    retornar 0
  }
  retornar a / b
}
```

### Retornar dentro de bucles

```bsk
funcion buscar_primero_par(valores: lista<entero>) -> entero {
  para cada n en valores {
    si n % 2 == 0 {
      retornar n
    }
  }
  retornar -1
}
```

> El ejemplo usa `para cada` y listas (experimental). El mismo patrón se puede escribir con `mientras` e indexación cuando sea viable.

## Errores comunes

- **Condición no booleana**: usar una comparación explícita (`x == 0`) en vez de depender de truthiness.
- **Olvidar actualizar el contador en `mientras`**: produce bucle infinito.
- **Usar `para cada`/rangos en código que debe ser estable**: prefiere `mientras` para Perfil v0.4.
- **Usar `romper`/`continuar` fuera de bucle**: error sintáctico/semántico.
- **Capturar errores genéricamente y seguir como si nada**: registra o maneja con criterio.
- **Anidar demasiados `si`**: extrae funciones o usa retorno temprano.

## Cuándo usar cada construcción

| Situación | Recomendación |
|-----------|---------------|
| Decisión simple | `si / sino` |
| Repetición con contador/condición (estable) | `mientras` |
| Iterar colección (si aceptas experimental) | `para cada` |
| Salir ante caso especial | `retornar` temprano |
| Seleccionar por forma de dato (experimental) | `coincidir` |
| Aislar operación fallible (experimental) | `intentar / rescatar` |