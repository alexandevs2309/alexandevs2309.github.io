# API de ejecución del Playground

Servidor Node (sin dependencias) que ejecuta el CLI real de BASILISCO y devuelve salida/diagnósticos.

## Requisitos

- Node 18+.
- Binario `basilisco` instalado y en PATH (o define `BASILISCO_BIN`).

## Ejecutar en local

```sh
ALLOW_EXEC=1 BASILISCO_BIN=basilisco node server/index.mjs
```

Endpoints:

- `GET /health` → `{ ok, allowExec }`
- `POST /ejecutar` body `{ "codigo": "..." }` → `{ stdout, stderr, code }`

## Variables

| Variable | Default | Descripción |
|---|---|---|
| `PORT` | `8787` | Puerto |
| `BASILISCO_BIN` | `basilisco` | Ruta al binario |
| `ALLOW_EXEC` | (vacío) | Debe ser `1` para habilitar ejecución |
| `EXEC_TIMEOUT_MS` | `5000` | Timeout por ejecución |
| `CORS_ORIGIN` | `*` | Origen permitido (restringe en producción) |

## Despliegue

Sirve este proceso en cualquier host Node (Render, Railway, Fly.io, VPS) y expón la URL con HTTPS. Luego compila el sitio con:

```sh
PUBLIC_PLAYGROUND_API=https://tu-api.example.com npm run build
```

## Seguridad

- Ejecuta código arbitrario: córrelo en un contenedor/sandbox aislado, con `ALLOW_EXEC=1` solo en el backend.
- Restringe `CORS_ORIGIN` al dominio del sitio.
- Mantén `EXEC_TIMEOUT_MS` bajo y limita memoria/CPU del host.