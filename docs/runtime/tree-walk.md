---
sidebar_position: 3
title: 'Tree-Walk Interpreter'
description: 'Intérprete Tree-Walk de BASILISCO 0.8.1: fallback oficial, paridad semántica y uso para depuración'
---

# Tree-Walk Interpreter

> **Estado:** Estable (perfil v0.4)

El Tree-Walk Interpreter evalúa el AST directamente. En 0.8.1 es el **fallback oficial** cuando seleccionas `--motor=arbol` y sirve como referencia de paridad semántica.

## Qué es

A diferencia de la VM, el Tree-Walk no ejecuta MIR: recorre y evalúa el árbol sintáctico (AST). Esto lo hace útil como implementación de referencia para comparar comportamientos.

## Cómo usarlo

```bash
# terminal
basilisco run --motor=arbol prog.bsk
```

También puedes ejecutarlo desde la forma abreviada del CLI:

```bash
# terminal
bsk r --motor=arbol prog.bsk
```

## Cuándo conviene usarlo

- **Depurar diferencias de motor:** si un programa se comporta raro en VM, compáralo con Tree-Walk.
- **Validar paridad semántica:** especialmente en el subconjunto del perfil v0.4.
- **Aislar problemas de pipeline:** ayuda a distinguir un problema de ejecución MIR/VM de uno más general.

## Ejemplo

```bsk
funcion suma(a: entero, b: entero) -> entero {
  retornar a + b
}

mostrar suma(2, 3)   # 5
```

```bash
# terminal
basilisco run --motor=arbol ejemplo.bsk
```

## Paridad y expectativas

La documentación indica "misma semántica en el subconjunto del perfil v0.4". Eso significa:

- Para código dentro del perfil v0.4, VM y Tree-Walk deberían coincidir.
- Fuera de ese subconjunto (características experimentales), puede haber diferencias o límites según la característica.

## Limitaciones

- No es el motor por defecto.
- No ejecuta MIR (por diseño), así que no sirve para observar el camino VM/MIR.
- No debe usarse como excusa para asumir que toda característica experimental tendrá paridad perfecta en todos los casos.

## Errores comunes

- **Comparar resultados sin fijar el mismo archivo/versión:** asegúrate de ejecutar exactamente el mismo `.bsk`.
- **Asumir que Tree-Walk "arregla" un bug del programa:** si ambos motores fallan, el problema probablemente está en el código.
- **Olvidar el perfil v0.4:** la paridad fuerte está documentada para ese subconjunto.

## Notas prácticas

- Si reportas un bug, incluye la salida con `--motor=vm` y con `--motor=arbol`.
- Usa `basilisco analizar` primero para descartar errores estáticos.
- En enseñanza o depuración, Tree-Walk es útil como segunda opinión de ejecución.
