---
title: BSK Exec
emoji: 🦎
colorFrom: green
colorTo: gray
sdk: docker
app_port: 8787
pinned: false
---

# BSK Exec

API de ejecución de BASILISCO para el playground de `alexandevs2309.github.io`.

- `POST /ejecutar` `{ "codigo": "..." }` → `{ stdout, stderr, code }`
- `GET /health`

Variables: `ALLOW_EXEC=1`, `CORS_ORIGIN=https://alexandevs2309.github.io`.

> Ejecuta código arbitrario en un contenedor aislado. No expongas datos sensibles.