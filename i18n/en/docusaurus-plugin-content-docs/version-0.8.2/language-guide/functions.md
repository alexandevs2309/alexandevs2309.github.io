---
sidebar_position: 4
title: 'Functions'
description: 'Declaration, parameters, return, closures, and higher-order functions'
---

# Functions

## Basic declaration

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}

mostrar sumar(3, 4)
# => 7
```

## Parameters

### Positional parameters

```bsk
funcion saludar(nombre: texto, veces: entero) -> texto {
  sea resultado = ""
  para cada _ en 1..=veces {
    resultado = resultado + "Hola, " + nombre + "\n"
  }
  retornar resultado
}
```

### Parameters with default values (experimental)

```bsk
funcion saludar(nombre: texto, veces: entero = 1) -> texto {
  # ...
}

saludar("BASILISCO")        # veces = 1
saludar("BASILISCO", 3)     # veces = 3
```

### Named parameters (experimental)

```bsk
funcion configurar(host: texto, puerto: entero = 8080, ssl: booleano = falso) {
  # ...
}

configurar(host = "localhost", ssl = verdadero)
```

## Return

### Explicit `retornar`

```bsk
funcion multiplicar(a: entero, b: entero) -> entero {
  retornar a * b
}
```

### Implicit return (last expression)

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  a + b    # Without 'retornar' — last expression is returned
}
```

### Early return

```bsk
funcion dividir(a: real, b: real) -> real {
  si b == 0.0 {
    retornar 0.0    # Early exit
  }
  retornar a / b
}
```

## Higher-order functions

### Functions as values

```bsk
funcion aplicar(f: funcion(entero) -> entero, x: entero) -> entero {
  retornar f(x)
}

funcion doble(x: entero) -> entero { retornar x * 2 }
funcion triple(x: entero) -> entero { retornar x * 3 }

mostrar aplicar(doble, 5)   # => 10
mostrar aplicar(triple, 5)  # => 15
```

### Closures (experimental)

```bsk
funcion crear_contador() -> funcion() -> entero {
  sea contador = 0
  retornar funcion() -> entero {
    contador = contador + 1
    retornar contador
  }
}

sea c1 = crear_contador()
sea c2 = crear_contador()

mostrar c1()  # => 1
mostrar c1()  # => 2
mostrar c2()  # => 1 (independent state)
```

### Anonymous functions (experimental)

```bsk
sea numeros = [1, 2, 3, 4, 5]

# Filter evens
sea pares = numeros.filtrar(funcion(n: entero) -> booleano {
  retornar n % 2 == 0
})
# => [2, 4]

# Map to double
sea dobles = numeros.mapear(funcion(n: entero) -> entero {
  retornar n * 2
})
# => [2, 4, 6, 8, 10]
```

## Recursion

```bsk
funcion fibonacci(n: entero) -> entero {
  si n <= 1 { retornar n }
  retornar fibonacci(n - 1) + fibonacci(n - 2)
}

funcion factorial(n: entero) -> entero {
  si n <= 1 { retornar 1 }
  retornar n * factorial(n - 1)
}
```

> **Note**: BASILISCO does not optimize tail-call recursion in the current VM. For deep loops, use `mientras` or `para cada`.

## Function attributes (experimental)

```bsk
#[inline]
funcion rapida(x: entero) -> entero { x * 2 }

#[no_mangle]
funcion exportada_c() -> entero { 42 }

#[test]
funcion prueba_suma() {
  assert(sumar(2, 3) == 5)
}
```

## Function type signatures

```bsk
# Function type that takes an integer and returns an integer
tipo OperacionUnaria = funcion(entero) -> entero

# Function type that takes two integers and returns a boolean
tipo Comparador = funcion(entero, entero) -> booleano

funcion procesar(op: OperacionUnaria, valor: entero) -> entero {
  retornar op(valor)
}
```

## Best practices

1. **Explicit typing** in public APIs for documentation and contracts
2. **Pure functions** when possible (no side effects)
3. **Descriptive names** in Spanish: `calcular_total`, `validar_entrada`
4. **Document** side effects and preconditions
5. **Avoid deep recursion** without tail-call optimization
