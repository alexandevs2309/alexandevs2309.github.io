---
title: 'Registro remoto'
description: 'Registro R6 con paquetes BPK firmados'
---

# Registro remoto

> **Estado verificado:** Experimental — verificado en entorno aislado, sin servicio público productivo

## Resumen

| Aspecto | Detalle |
|---------|---------|
| Formato | BPK con firma Ed25519 + SHA-256 |
| Comandos | `registry`, `login`, `instalar-remoto`, `search`, `info` |
| Estado | Verificado en aislamiento (fase 12 aprobada) |

## Ejemplo / uso

```bash
basilisco instalar-remoto <url>
```
