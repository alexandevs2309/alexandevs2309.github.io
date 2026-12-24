---
sidebar_position: 9
title: 'Pattern matching'
description: 'Pattern matching en BASILISCO 0.8.1 con coincidir/caso/defecto: patrones, desestructuración y guardas experimentales.'
---

# Pattern matching

`coincidir` permite comparar un valor contra patrones y ejecutar la rama correspondiente.

> **Estado:** Experimental (0.8.x). La cobertura de patrones avanzados y guardas puede variar por motor.

## Sintaxis básica

```bsk
coincidir valor {
  caso 1 => mostrar "uno"
  caso 2 => mostrar "dos"
  caso _ => mostrar "otro"
}
```

Partes:
- `coincidir valor`: expresión/valor a evaluar.
- `caso patron => ...`: rama que se ejecuta si el patrón coincide.
- `_`: comodín, coincide con cualquier valor.

## Patrones literales

```bsk
sea n = 2

coincidir n {
  caso 1 => mostrar "uno"
  caso 2 => mostrar "dos"
  caso _ => mostrar "otro"
}
```

## Comodín y variable

- `_` ignora el valor (útil como caso por defecto).
- Un nombre de variable puede capturar el valor coincidente.

```bsk
sea n = 99

coincidir n {
  caso 0 => mostrar "cero"
  caso x => mostrar x
}
```

## Desestructuración de variantes (ADTs)

```bsk
tipo Opcion<T> = Algun { valor: T } | Ninguno

funcion mostrar_opcional(x: Opcion<entero>) {
  coincidir x {
    caso Algun { valor } => mostrar valor
    caso Ninguno => mostrar "nada"
  }
}
```

También funciona con enums más complejos:

```bsk
tipo Forma =
  | Circulo { radio: real }
  | Rectangulo { ancho: real, alto: real }

funcion describir(f: Forma) {
  coincidir f {
    caso Circulo { radio } => mostrar radio
    caso Rectangulo { ancho, alto } => mostrar ancho
  }
}
```

## Guardas (experimental)

Una guarda añade una condición adicional al patrón:

```bsk
coincidir x {
  caso n si n > 0 => mostrar "positivo"
  caso n si n < 0 => mostrar "negativo"
  caso _ => mostrar "cero"
}
```

> Las guardas son experimentales y pueden tener cobertura parcial.

## Patrones soportados (referencia)

| Patrón | Ejemplo | Estado esperado |
|--------|---------|-----------------|
| Literal | `caso 42 => ...` | Experimental |
| Variable | `caso x => ...` | Experimental |
| Comodín | `caso _ => ...` | Experimental |
| Struct/Enum | `caso Punto { x, y } => ...` | Experimental |
| Rango | `caso 1..=10 => ...` | Experimental |
| Tupla | `caso (x, y) => ...` | Experimental (según soporte) |
| Guarda | `caso x si x > 0 => ...` | Experimental |

## Buenas prácticas

- Coloca casos específicos antes que los generales.
- Usa `_` como último caso cuando quieras un default explícito.
- Mantén las ramas pequeñas; extrae lógica a funciones si crece.
- Prefiere patrones que el compilador pueda verificar por exhaustividad.

## Errores comunes

| Caso | Problema | Corrección |
|------|----------|------------|
| No cubrir variantes | Coincidencia incompleta | Añade casos faltantes o `_` |
| Orden incorrecto | Un caso general captura antes | Mueve el caso general al final |
| Guardas complejas no soportadas | Error de soporte | Simplifica la guarda |
| Campos mal nombrados al desestructurar | No coincide | Usa los nombres del tipo |

## Limitaciones conocidas (0.8.x)

- Feature experimental.
- El soporte exacto de patrones puede variar entre motores.
- Usa `basilisco analizar` para confirmar la forma soportada.

## Ver también

- [Enums y ADTs](./enums)
- [Sentencias](../syntax-reference/statements)
- [Control de flujo](../language-guide/control-flow)
