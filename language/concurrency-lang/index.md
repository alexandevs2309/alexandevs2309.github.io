---
title: 'Concurrencia (lenguaje)'
description: 'Tareas y canales FIFO'
---

# Concurrencia (lenguaje)

Fase 10 aprobada: tareas ligeras + canales FIFO con paridad VM/Tree-Walk en el subconjunto. Sin cancelación, timeout ni `select`.

:::success Estable — perfil v0.4
- `iniciar_tarea`/`esperar_tarea`
- `crear_canal`/`enviar`/`recibir`/`cerrar_canal`
:::

:::caution Experimental — línea 0.8.x
- Cancelación y timeout
- Canales acotados con backpressure
- Soporte nativo/WASM
:::

## Ejemplo

```bsk
sea c = crear_canal()
enviar(c, 1)
mostrar recibir(c)
```

La referencia ejecutable completa está en la [Guía del lenguaje](/docs/language-guide/).
