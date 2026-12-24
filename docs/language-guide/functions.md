---
sidebar_position: 5
title: 'Funciones'
description: 'Declaración, parámetros, retorno, orden superior, closures y buenas prácticas para funciones en BASILISCO 0.8.1.'
---

# Funciones

Las funciones son la unidad principal de organización en BASILISCO. Permiten nombrar comportamiento, reutilizar lógica y definir contratos mediante tipos.

## Declaración básica

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}

mostrar sumar(3, 4)
# => 7
```

Partes de la declaración:

- `funcion`: palabra clave.
- `sumar`: nombre de la función.
- `(a: entero, b: entero)`: parámetros con tipo.
- `-> entero`: tipo de retorno.
- `{ ... }`: cuerpo.

## Nombres y convenciones

- Usa `snake_case`: `calcular_total`, `leer_archivo`.
- Prefiere verbos o frases verbales para acciones.
- Usa nombres que expresen el dominio, no la implementación.

```bsk
funcion calcular_iva(subtotal: real) -> real {
  retornar subtotal * 0.21
}
```

## Parámetros

### Parámetros posicionales

Los parámetros se pasan en el orden en que fueron declarados.

```bsk
funcion saludar(nombre: texto, veces: entero) {
  sea i = 0
  mientras i < veces {
    mostrar "Hola, " + nombre
    i = i + 1
  }
}

saludar("BASILISCO", 2)
# => Hola, BASILISCO
# => Hola, BASILISCO
```

### Tipado de parámetros

Anotar parámetros es la práctica recomendada, especialmente en funciones públicas.

```bsk
funcion area_rectangulo(ancho: real, alto: real) -> real {
  retornar ancho * alto
}
```

Beneficios:

- documenta el contrato,
- evita llamadas ambiguas,
- facilita diagnóstico de errores.

### Parámetros con valor por defecto (experimental)

Algunas formas de parámetros opcionales pueden existir en estado experimental. No los asumas como parte estable del Perfil v0.4.

```bsk
# Experimental
funcion saludar(nombre: texto, veces: entero = 1) {
  sea i = 0
  mientras i < veces {
    mostrar "Hola, " + nombre
    i = i + 1
  }
}
```

Si necesitas compatibilidad máxima, pasa todos los argumentos explícitamente.

## Retorno

### `retornar` explícito

La forma más clara y recomendada:

```bsk
funcion multiplicar(a: entero, b: entero) -> entero {
  retornar a * b
}
```

### Retorno temprano

`retornar` termina la función inmediatamente. Útil para validaciones y casos base.

```bsk
funcion dividir(a: real, b: real) -> real {
  si b == 0.0 {
    retornar 0.0
  }
  retornar a / b
}
```

```bsk
funcion factorial(n: entero) -> entero {
  si n <= 1 {
    retornar 1
  }
  retornar n * factorial(n - 1)
}
```

### Retorno implícito (última expresión)

BASILISCO puede aceptar la última expresión como valor de retorno en funciones con expresión final. Sin embargo, para legibilidad y consistencia, se recomienda `retornar` explícito.

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  a + b
}
```

Usa retorno implícito solo cuando sea muy obvio y el equipo lo permita.

## Llamadas a funciones

```bsk
funcion doble(x: entero) -> entero {
  retornar x * 2
}

sea resultado = doble(21)
mostrar resultado  # => 42
```

Las llamadas pueden componerse:

```bsk
funcion sumar(a: entero, b: entero) -> entero {
  retornar a + b
}

funcion doble(x: entero) -> entero {
  retornar x * 2
}

mostrar doble(sumar(2, 3))  # => 10
```

## Alcance y parámetros

- Los parámetros son locales a la función.
- Las variables declaradas dentro de la función no son visibles fuera.
- Una función puede leer nombres del ámbito exterior según las reglas de alcance del lenguaje, pero conviene minimizar ese acoplamiento.

```bsk
const FACTOR = 2

funcion escalar(x: entero) -> entero {
  retornar x * FACTOR
}
```

Si una función depende de un valor externo importante, considera pasarlo como parámetro.

## Funciones de orden superior

Una función de orden superior recibe funciones como argumento o devuelve una función.

```bsk
funcion aplicar(f: funcion(entero) -> entero, x: entero) -> entero {
  retornar f(x)
}

funcion doble(x: entero) -> entero {
  retornar x * 2
}

funcion triple(x: entero) -> entero {
  retornar x * 3
}

mostrar aplicar(doble, 5)   # => 10
mostrar aplicar(triple, 5)  # => 15
```

Esto permite reutilizar patrones (validación, transformación, composición).

## Closures (experimental)

Un closure es una función que captura variables de su entorno.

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
mostrar c2()  # => 1
```

Notas:

- Los closures son **experimentales** en 0.8.1.
- Úsalos con cuidado: la captura de estado mutable puede dificultar el razonamiento.
- Verifica el comportamiento en el motor objetivo (VM recomendado).

## Funciones anónimas (experimental)

```bsk
sea numeros = [1, 2, 3, 4, 5]

sea pares = numeros.filtrar(funcion(n: entero) -> booleano {
  retornar n % 2 == 0
})
```

Notas:

- Las funciones anónimas y los métodos funcionales de colecciones son experimentales.
- La disponibilidad de métodos como `filtrar`/`mapear`/`reducir` es más completa en VM.

## Recursión

BASILISCO permite recursión.

```bsk
funcion fibonacci(n: entero) -> entero {
  si n <= 1 {
    retornar n
  }
  retornar fibonacci(n - 1) + fibonacci(n - 2)
}
```

### Límite práctico: sin optimización de cola garantizada

La VM actual no garantiza optimización de recursión de cola (TCO). Para iteraciones profundas, prefiere `mientras`.

```bsk
# Preferible para conteos grandes
funcion sumar_hasta(n: entero) -> entero {
  sea i = 1
  sea total = 0
  mientras i <= n {
    total = total + i
    i = i + 1
  }
  retornar total
}
```

## Firmas de tipo de función

Puedes describir tipos de función para parámetros de orden superior.

```bsk
tipo OperacionUnaria = funcion(entero) -> entero
tipo Comparador = funcion(entero, entero) -> booleano

funcion procesar(op: OperacionUnaria, valor: entero) -> entero {
  retornar op(valor)
}
```

> Los alias/tipos de función y su uso avanzado pueden depender de características experimentales del sistema de tipos.

## Atributos de función (experimental)

La sintaxis de atributos existe para casos especiales, pero debe considerarse experimental salvo documentación específica del toolchain.

```bsk
#[inline]
funcion rapida(x: entero) -> entero {
  retornar x * 2
}
```

No dependas de atributos para la semántica básica del programa.

## Efectos secundarios

Una función puede:

- calcular y retornar un valor (pura),
- o producir efectos (mostrar salida, leer/escribir archivos, enviar por canal, llamar FFI).

```bsk
# Más pura: fácil de probar
funcion impuesto(monto: real) -> real {
  retornar monto * 0.21
}

# Con efecto secundario
funcion imprimir_total(monto: real) {
  mostrar "Total: " + texto(monto)
}
```

Recomendación: separa cálculo de E/S cuando sea posible.

## Errores comunes

- **No anotar tipos en APIs públicas**: dificulta el uso y el diagnóstico.
- **Olvidar `retornar`**: la función no devuelve el valor esperado.
- **Recursión profunda sin TCO**: puede agotar pila/recursos; usa `mientras`.
- **Capturar estado mutable en closures sin necesidad**: introduce bugs sutiles.
- **Funciones que hacen demasiado**: divide por responsabilidades.

## Buenas prácticas

- Una función, una responsabilidad.
- Nombres descriptivos en español.
- Tipos explícitos en parámetros y retorno.
- Preferir funciones puras para lógica de negocio.
- Usar retorno temprano para validar entradas.
- Añadir ejemplos ejecutables para funciones públicas.