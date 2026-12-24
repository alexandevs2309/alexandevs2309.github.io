---
sidebar_position: 11
title: 'Avanzado'
description: 'Características avanzadas de BASILISCO 0.8.1: structs, enums/ADTs, pattern matching, genéricos y traits (experimental).'
---

# Programación avanzada

Esta sección cubre características avanzadas del lenguaje para modelar datos y comportamiento con más expresividad: structs, enums/ADTs, `coincidir`, genéricos y traits.

> ⚠️ **Experimental en 0.8.x.** Estas características están en evolución. La cobertura es más completa en la VM y parcial/ausente en otros motores. No las asumas como parte estable del Perfil v0.4.

## Cuándo usar estas características

Úsalas cuando:

- necesitas modelar datos con forma explícita (structs);
- un valor puede ser una de varias variantes (enums/ADTs);
- quieres manejar variantes de forma exhaustiva (`coincidir`);
- quieres reutilizar lógica sobre varios tipos (genéricos/traits).

Evítalas cuando:

- necesitas máxima compatibilidad estable;
- el backend objetivo no las soporta;
- una solución más simple con funciones y tipos primitivos basta.

## Structs

Un struct define un tipo con campos nombrados.

```bsk
tipo Punto = {
  x: real,
  y: real
}

sea origen = Punto { x: 0.0, y: 0.0 }
mostrar origen.x  # => 0.0
mostrar origen.y  # => 0.0
```

### Structs anidados

```bsk
tipo Punto = { x: real, y: real }

tipo Rectangulo = {
  origen: Punto,
  ancho: real,
  alto: real
}

sea rect = Rectangulo {
  origen: Punto { x: 1.0, y: 2.0 },
  ancho: 10.0,
  alto: 5.0
}

mostrar rect.origen.x  # => 1.0
```

### Mutación

La mutación depende de cómo se haya declarado la variable/binding.

```bsk
var p = Punto { x: 0.0, y: 0.0 }
p.x = 10.0
mostrar p.x  # => 10.0
```

### Métodos (experimental)

Algunas formas de métodos con `impl` están en desarrollo.

```bsk
tipo Contador = { valor: entero }

impl Contador {
  funcion nuevo() -> Contador {
    retornar Contador { valor: 0 }
  }

  funcion incrementar(self: &Contador) {
    self.valor = self.valor + 1
  }

  funcion obtener(self: &Contador) -> entero {
    retornar self.valor
  }
}
```

> La sintaxis exacta de `self`, referencias (`&`, `&mut`) y despacho de métodos puede variar por motor/versión. Trátala como experimental.

## Enums / ADTs (tipos algebraicos)

Un enum/ADT representa una elección entre variantes.

```bsk
tipo Opcion<T> =
  | Algun { valor: T }
  | Ninguno
```

```bsk
tipo Resultado<T, E> =
  | Exito { valor: T }
  | Error { mensaje: E }
```

```bsk
tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }
  | Triangulo { base: real, altura: real }
```

### Construcción

```bsk
sea a = Opcion::Algun { valor: 42 }
sea b = Opcion::Ninguno

sea ok = Resultado::Exito { valor: "listo" }
sea err = Resultado::Error { mensaje: "falló" }
```

### Cuándo usar ADTs

- Estados mutuamente excluyentes.
- Resultados que pueden ser éxito o fallo.
- Árboles y estructuras recursivas (experimental).

## `coincidir` (pattern matching)

`coincidir` permite seleccionar una rama según el valor o la forma de un dato.

### Básico

```bsk
funcion describir(opcion: Opcion<entero>) -> texto {
  coincidir opcion {
    caso Algun { valor } => "Valor: " + texto(valor)
    caso Ninguno => "Sin valor"
  }
}
```

### Con ADTs

```bsk
funcion area(forma: Forma) -> real {
  coincidir forma {
    caso Circulo { radio } => 3.14159 * radio * radio
    caso Rectangulo { ancho, alto } => ancho * alto
    caso Triangulo { base, altura } => (base * altura) / 2.0
  }
}
```

### Patrones útiles

| Patrón | Ejemplo | Uso |
|--------|---------|-----|
| Literal | `caso 0 => ...` | Valor exacto |
| Variable | `caso x => ...` | Captura |
| Comodín | `caso _ => ...` | Caso por defecto |
| Rango | `caso 1..=10 => ...` | Rangos (experimental) |
| Desestructuración | `caso Punto { x, y } => ...` | Extrae campos |
| Guarda | `caso x si x > 0 => ...` | Condición adicional |

### Guardas

```bsk
funcion signo(n: entero) -> texto {
  coincidir n {
    caso x si x > 0 => "positivo"
    caso x si x < 0 => "negativo"
    caso _ => "cero"
  }
}
```

### Tuplas/patrones compuestos (experimental)

```bsk
coincidir (x, y) {
  caso (0, 0) => "origen"
  caso (_, 0) => "eje X"
  caso (0, _) => "eje Y"
  caso _ => "otro punto"
}
```

> La cobertura de patrones avanzados depende del motor. Prueba en VM.

## Genéricos

Los genéricos permiten escribir código reusable para varios tipos.

### Funciones genéricas

```bsk
funcion identidad<T>(x: T) -> T {
  retornar x
}

mostrar identidad(42)
mostrar identidad("hola")
```

### Structs genéricos

```bsk
tipo Caja<T> = {
  valor: T
}

sea caja_entero = Caja { valor: 42 }
sea caja_texto = Caja { valor: "hola" }
```

### Múltiples parámetros de tipo

```bsk
tipo Par<A, B> = {
  primero: A,
  segundo: B
}

sea p = Par { primero: 1, segundo: "uno" }
```

## Traits

Un trait define un conjunto de métodos que un tipo puede implementar.

```bsk
trait Mostrable {
  funcion mostrar_texto(self: &Self) -> texto;
}
```

### Implementación

```bsk
tipo Persona = { nombre: texto, edad: entero }

impl Mostrable for Persona {
  funcion mostrar_texto(self: &Persona) -> texto {
    retornar self.nombre + " (" + texto(self.edad) + ")"
  }
}
```

### Uso polimórfico (experimental)

```bsk
funcion imprimir<T: Mostrable>(x: &T) {
  mostrar x.mostrar_texto()
}
```

> Bounds de traits, resolución de métodos y monomorfización son áreas experimentales en 0.8.x.

## Combinando genéricos y ADTs

```bsk
tipo Resultado<T, E> =
  | Exito { valor: T }
  | Fallo { error: E }

funcion mapear_resultado<T, E>(r: Resultado<T, E>, f: funcion(T) -> T) -> Resultado<T, E> {
  coincidir r {
    caso Exito { valor } => Exito { valor: f(valor) }
    caso Fallo { error } => Fallo { error: error }
  }
}
```

Este patrón es útil, pero recuerda que depende de varias capacidades experimentales a la vez.

## Errores comunes

- **Asumir paridad total entre motores**: la VM es la referencia.
- **Usar demasiada abstracción temprano**: empieza simple.
- **Olvidar el caso por defecto/completo en `coincidir`**: cubre todas las variantes.
- **Depender de sintaxis avanzada no soportada en tu motor**: valida con pruebas pequeñas.
- **Confundir experimental con estable**: estas features pueden cambiar.

## Estado actual (0.8.1)

| Característica | VM | Tree-Walk | Nativo | WASM |
|----------------|----|-----------|--------|------|
| Structs básicos | ✅ Experimental | ✅ Parcial | ❌ | ❌ |
| Métodos en structs (`impl`) | ✅ Experimental | Parcial | ❌ | ❌ |
| Enums/ADTs | ✅ Experimental | Parcial | ❌ | ❌ |
| `coincidir` básico | ✅ Experimental | Parcial | ❌ | ❌ |
| Guardas / patrones avanzados | ✅ Experimental | ❌/Parcial | ❌ | ❌ |
| Genéricos (funciones) | ✅ Experimental | Parcial | ❌ | ❌ |
| Genéricos (structs) | ✅ Experimental | Parcial | ❌ | ❌ |
| Traits básicos | ✅ Experimental | Parcial | ❌ | ❌ |
| Bounds genéricos | Parcial | ❌ | ❌ | ❌ |

## Recomendación práctica

Para 0.8.1:

- Usa el núcleo estable para lógica crítica.
- Aísla features avanzadas en módulos experimentales.
- Añade pruebas en VM y documenta el motor esperado.
- Si una feature avanzada bloquea portabilidad, mantén una ruta alternativa simple.