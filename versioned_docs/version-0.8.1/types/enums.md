---
sidebar_position: 6
title: 'Enums y ADTs'
description: 'Enums y tipos algebraicos de datos en BASILISCO 0.8.1: variantes, datos asociados y uso con coincidir.'
---

# Enums y ADTs

Los enums (tipos algebraicos de datos, ADT) modelan un valor que puede ser una de varias variantes posibles.

> **Estado:** Experimental (0.8.x). Verifica cobertura con `basilisco analizar`.

## Cuándo usar un enum/ADT

- Cuando un valor tiene estados mutuamente excluyentes.
- Cuando cada estado puede llevar datos distintos.
- Cuando quieres que `coincidir` obligue a considerar variantes.

## Declaración básica

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno
```

Este ejemplo define un tipo genérico con dos variantes:
- `Algun { valor: T }`: contiene un valor.
- `Ninguno`: representa ausencia.

## Variantes con datos

```bsk
tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }
  | Triangulo { base: real, altura: real }
```

Cada variante puede tener campos con nombre y tipo.

## Construcción de valores

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno

sea a = Algun { valor: 42 }
sea b = Ninguno
```

Para un enum de formas:

```bsk
tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }

sea c = Circulo { radio: 2.0 }
sea r = Rectangulo { ancho: 3.0, alto: 4.0 }
```

## Consumo con `coincidir`

`coincidir` permite desestructurar variantes.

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

### Exhaustividad

En el subconjunto soportado, el compilador puede verificar que los casos cubran las variantes. Si falta una variante, añade el caso correspondiente o un comodín `_` cuando tenga sentido.

```bsk
coincidir valor {
  caso Algun { valor } => mostrar valor
  caso Ninguno => mostrar "sin valor"
}
```

## Patrones útiles

### Valores opcionales

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno

funcion mostrar_opcional(x: Opcion<entero>) {
  coincidir x {
    caso Algun { valor } => mostrar valor
    caso Ninguno => mostrar "nada"
  }
}
```

### Modelar errores de dominio (conceptual)

Los ADTs son útiles para representar resultados o estados. La forma exacta de `Resultado`/`Exito`/`Error` depende del diseño de tu código y del soporte disponible; usa la sintaxis de variantes mostrada arriba.

## Errores comunes

| Caso | Problema | Corrección |
|------|----------|------------|
| Olvidar una variante en `coincidir` | Coincidencia no exhaustiva | Agrega el caso faltante |
| Confundir nombres de campos | No coincide el patrón | Usa los mismos nombres declarados |
| Usar ADTs como si fueran estables en todos los backends | Cobertura parcial | Prueba en el motor objetivo |
| Mezclar sintaxis no soportada | Error de parseo/soporte | Sigue las formas mostradas en la guía |

## Limitaciones conocidas (0.8.x)

- Soporte experimental y variable por motor.
- El patrón de matching avanzado (guardas complejas, patrones anidados profundos) puede no estar disponible en todos los contextos.
- Prefiere ejemplos pequeños y verificados con `basilisco analizar`.

## Ver también

- [Pattern matching](./pattern-matching)
- [Structs](./structs)
- [Genéricos](./generics)
