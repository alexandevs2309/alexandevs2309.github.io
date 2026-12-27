---
sidebar_position: 3
title: 'Control Flow'
description: 'Conditionals, loops, match, and flow control'
---

# Control flow

## Conditionals `si` / `sino` / `sino si`

### Basic form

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

### As an expression (returns a value)

```bsk
sea resultado = si puntuacion >= 60 {
  "Aprobado"
} sino {
  "Reprobado"
}
mostrar resultado
# => Aprobado
```

### Chaining

```bsk
funcion clasificar(nota: entero) -> texto {
  retornar si nota >= 90 { "Sobresaliente" }
        sino si nota >= 70 { "Notable" }
        sino si nota >= 60 { "Bien" }
        sino si nota >= 50 { "Suficiente" }
        sino { "Insuficiente" }
}
```

## Loops

### `mientras` — While condition holds

```bsk
sea i = 0
mientras i < 5 {
  mostrar i
  i = i + 1
}
# => 0 1 2 3 4
```

### `para cada` — Iteration over collections (experimental)

```bsk
sea frutas = ["manzana", "banana", "cereza"]

para cada fruta en frutas {
  mostrar fruta
}
# => manzana banana cereza

# With index (experimental)
para cada i, fruta en frutas {
  mostrar i + ": " + fruta
}
# => 0: manzana 1: banana 2: cereza
```

### Ranges (experimental)

```bsk
# Inclusive: 1..=5 => 1,2,3,4,5
para cada i en 1..=5 {
  mostrar i
}

# Exclusive: 0..5 => 0,1,2,3,4
para cada i en 0..5 {
  mostrar i
}

# Descending (experimental)
para cada i en (5..=1).reverso() {
  mostrar i
}
```

### `romper` and `continuar` (experimental)

```bsk
# Romper: exits the loop
para cada i en 1..=10 {
  si i == 5 { romper }
  mostrar i
}
# => 1 2 3 4

# Continuar: skips to the next iteration
para cada i en 1..=5 {
  si i == 3 { continuar }
  mostrar i
}
# => 1 2 4 5
```

## `coincidir` — Pattern matching (experimental)

```bsk
tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }
  | Triangulo { base: real, altura: real }

funcion area(forma: Forma) -> real {
  coincidir forma {
    caso Circulo { radio } => 3.14159 * radio * radio
    caso Rectangulo { ancho, alto } => ancho * alto
    caso Triangulo { base, altura } => (base * altura) / 2.0
  }
}
```

### Supported patterns

| Pattern | Example | Description |
|---------|---------|-------------|
| Literal | `caso 42 => ...` | Matches an exact value |
| Variable | `caso x => ...` | Captures any value |
| Range | `caso 1..=10 => ...` | Matches a range |
| Tuple | `caso (x, y) => ...` | Destructures a tuple |
| Struct/Enum | `caso Punto { x, y } => ...` | Destructures fields |
| Wildcard | `caso _ => ...` | Matches anything (default) |
| Guard | `caso x si x > 0 => ...` | Additional condition |

## `intentar` / `rescatar` — Error handling (experimental)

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
  mostrar "Error capturado: " + e
}
# => Error capturado: División por cero
```

### Multiple `rescatar` clauses

```bsk
intentar {
  operacion_riesgosa()
} rescatar e si e.tipo == "IO" {
  mostrar "Error de E/S: " + e.mensaje
} rescatar e si e.tipo == "Parse" {
  mostrar "Error de análisis: " + e.mensaje
} rescatar e {
  mostrar "Error genérico: " + e
}
```

## `retornar` — Early exit

```bsk
funcion buscar(lista: lista<entero>, objetivo: entero) -> entero {
  para cada i, valor en lista {
    si valor == objetivo {
      retornar i    # Exits the function immediately
    }
  }
  retornar -1       # Not found
}
```

## Control keyword summary

| Keyword | Use | Status |
|---------|-----|--------|
| `si` / `sino` / `sino si` | Conditional | ✅ Stable |
| `mientras` | Conditional loop | ✅ Stable |
| `para cada` | Iteration | ⚠️ Experimental |
| `coincidir` | Pattern matching | ⚠️ Experimental |
| `intentar` / `rescatar` | Error handling | ⚠️ Experimental |
| `romper` / `continuar` | Loop control | ⚠️ Experimental |
| `retornar` | Function exit | ✅ Stable |
