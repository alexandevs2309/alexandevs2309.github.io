---
title: 'Gestor de paquetes'
description: 'Dependencias locales, lockfile y publicación'
---

# Gestor de paquetes

> **Estado verificado:** Estable (local) · Experimental (remoto/publicación)

## Resumen

| Aspecto | Detalle |
|---------|---------|
| Manifiesto | `basilisco.toml` |
| Lockfile | `basilisco.lock` |
| Comandos | `inicializar`, `agregar`, `instalar`, `paquetes`, `actualizar`, `publicar` |
| Limitación TOML | Dos parsers manuales de subconjuntos: sin compatibilidad TOML total prometida |

## Ejemplo / uso

```bash
basilisco inicializar mi_app
basilisco instalar
```
