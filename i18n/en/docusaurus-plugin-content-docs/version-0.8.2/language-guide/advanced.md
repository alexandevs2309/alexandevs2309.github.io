---
sidebar_position: 10
title: 'Advanced'
description: 'Structs, enums, generics, traits, and pattern matching'
---

# Advanced programming

> ⚠️ **Experimental in 0.8.x** — Structs, enums/ADTs, generics, traits, and `coincidir` are under development. Coverage varies across engines.

## Structs

```bsk
tipo Punto = {
  x: real,
  y: real
}

tipo Rectangulo = {
  origen: Punto,
  ancho: real,
  alto: real
}

# Instantiation
var origen = Punto { x: 0.0, y: 0.0 }
var rect = Rectangulo {
  origen: origen,
  ancho: 10.0,
  alto: 5.0
}

# Field access
mostrar rect.ancho      # => 10.0
mostrar rect.origen.x   # => 0.0

# Mutation (requires var)
rect.ancho = 20.0
```

### Methods on structs (experimental)

```bsk
tipo Contador = {
  valor: entero
}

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

var c = Contador::nuevo()
c.incrementar()
mostrar c.obtener()  # => 1
```

## Enums / ADTs (Algebraic Data Types)

```bsk
tipo Opcion<T> =
  | Algun { valor: T }
  | Ninguno

tipo Resultado<T, E> =
  | Exito { valor: T }
  | Error { codigo: entero, mensaje: texto }

tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }
  | Triangulo { base: real, altura: real }

# Construction
sea algun_numero = Opcion::Alguno { valor: 42 }
sea vacio = Opcion::Ninguno

sea area_circulo = Forma::Circulo { radio: 5.0 }
```

## Pattern matching with `coincidir`

```bsk
funcion describir(opcion: Opcion<entero>) -> texto {
  coincidir opcion {
    caso Algun { valor } => "Valor: " + texto(valor)
    caso Ninguno => "Sin valor"
  }
}

funcion area(forma: Forma) -> real {
  coincidir forma {
    caso Circulo { radio } => 3.14159 * radio * radio
    caso Rectangulo { ancho, alto } => ancho * alto
    caso Triangulo { base, altura } => (base * altura) / 2.0
  }
}

funcion procesar(resultado: Resultado<texto, texto>) -> texto {
  coincidir resultado {
    caso Exito { valor } => "OK: " + valor
    caso Error { codigo, mensaje } => "Error " + texto(codigo) + ": " + mensaje
  }
}
```

### Advanced patterns

```bsk
# Guard (condition)
coincidir x {
  caso n si n > 0 => "Positivo"
  caso n si n < 0 => "Negativo"
  caso _ => "Cero"
}

# Range
coincidir edad {
  caso 0..=12 => "Niño"
  caso 13..=17 => "Adolescente"
  caso 18..=64 => "Adulto"
  caso _ => "Adulto mayor"
}

# Tuple
coincidir (x, y) {
  caso (0, 0) => "Origen"
  caso (_, 0) => "Eje X"
  caso (0, _) => "Eje Y"
  caso _ => "Cuadrante"
}

# Nested destructuring
tipo Nodo = { valor: entero, izquierda: Opcion<Nodo>, derecha: Opcion<Nodo> }

coincidir arbol {
  caso Nodo { valor: v, izquierda: Algun { valor: izq }, derecha: Ninguno } =>
    "Nodo con hijo izquierdo: " + texto(v) + ", " + texto(izq)
  caso _ => "Otro"
}
```

## Generics

```bsk
# Generic function
funcion identidad<T>(x: T) -> T {
  retornar x
}

mostrar identidad(42)        # entero
mostrar identidad("hola")    # texto
mostrar identidad([1, 2, 3]) # lista<entero>

# Generic struct
tipo Contenedor<T> = {
  elemento: T
}

var caja_entero = Contenedor { elemento: 42 }
var caja_texto = Contenedor { elemento: "hola" }

# Multiple parameters
tipo Par<A, B> = { primero: A, segundo: B }

var par = Par { primero: 1, segundo: "uno" }
```

### Constraints (experimental)

```bsk
# Requires trait (see traits section)
funcion sumar<T: Sumable>(a: T, b: T) -> T {
  retornar a + b  # Requires that T implements Sumable
}
```

## Traits (Type classes)

```bsk
trait Mostrable {
  funcion mostrar(self: &Self) -> texto;
}

trait Igualable {
  funcion igual(self: &Self, otro: &Self) -> booleano;
}

# Implementation for a primitive type
impl Mostrable for entero {
  funcion mostrar(self: &entero) -> texto {
    retornar texto(*self)
  }
}

impl Mostrable for texto {
  funcion mostrar(self: &texto) -> texto {
    retornar *self
  }
}

# Implementation for a struct
tipo Persona = { nombre: texto, edad: entero }

impl Mostrable for Persona {
  funcion mostrar(self: &Persona) -> texto {
    retornar self.nombre + " (" + texto(self.edad) + ")"
  }
}

# Polymorphic usage
funcion imprimir<T: Mostrable>(x: &T) {
  mostrar x.mostrar()
}

imprimir(&42)
imprimir(&"hola")
imprimir(&Persona { nombre: "Ana", edad: 30 })
```

## Generics + Traits = Generic programming

```bsk
trait Iterador {
  tipo Elemento;
  funcion siguiente(self: &mut Self) -> Opcion<Self::Elemento>;
}

funcion recolectar<I: Iterador>(iter: &mut I) -> lista<I::Elemento> {
  sea resultado: lista<I::Elemento> = []
  mientras verdadero {
    coincidir iter.siguiente() {
      caso Algun { valor } => resultado.agregar(valor)
      caso Ninguno => romper
    }
  }
  retornar resultado
}
```

## Current status

| Feature | VM | Tree-Walk | Native | WASM |
|---------|-----|-----------|--------|------|
| Basic structs | ✅ | ✅ | ❌ | ❌ |
| Methods on structs | ✅ | Partial | ❌ | ❌ |
| Enums/ADTs | ✅ | Partial | ❌ | ❌ |
| Basic `coincidir` | ✅ | Partial | ❌ | ❌ |
| `coincidir` with guards | ✅ | ❌ | ❌ | ❌ |
| Generics (functions) | ✅ | Partial | ❌ | ❌ |
| Generics (structs) | ✅ | Partial | ❌ | ❌ |
| Basic traits | ✅ | Partial | ❌ | ❌ |
| Generic bounds | Partial | ❌ | ❌ | ❌ |
| Monomorphization | ✅ | ❌ | ❌ | ❌ |
