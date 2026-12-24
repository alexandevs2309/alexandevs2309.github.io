# API de ejecución del Playground (bsk-exec)

Servidor Node sin dependencias que ejecuta el CLI real de BASILISCO y devuelve
salida y diagnósticos. Portado desde la web anterior (`server/`), con una
corrección: invoca `basilisco run <archivo>` (subcomando real) en vez de
`ejecutar` (alias inexistente en la lista de comandos del CLI).

## Requisitos

- Node 18+.
- Binario `basilisco` en PATH (o define `BASILISCO_BIN`).

## Ejecución local

```sh
ALLOW_EXEC=1 BASILISCO_BIN=basilisco node playground-server/index.mjs
```

Endpoints:

- `GET /health` → `{ ok, allowExec }`
- `POST /ejecutar` con cuerpo `{ "codigo": "..." }` → `{ stdout, stderr, code }`

## Variables

| Variable          | Defecto     | Descripción                                   |
| ----------------- | ----------- | --------------------------------------------- |
| `PORT`            | `8787`      | Puerto de escucha                             |
| `BASILISCO_BIN`   | `basilisco` | Ruta al binario                               |
| `ALLOW_EXEC`      | (vacío)     | Debe ser `1` para habilitar la ejecución      |
| `EXEC_TIMEOUT_MS` | `5000`      | Timeout por ejecución                         |
| `CORS_ORIGIN`     | `*`         | Origen permitido (restringe en producción)    |

## Despliegue

Con Docker (compila el CLI desde `alexandevs2309/nexo`):

```sh
docker build -t bsk-exec playground-server
docker run -p 8787:8787 -e ALLOW_EXEC=1 -e CORS_ORIGIN=https://alexandevs2309.github.io bsk-exec
```

El `render.yaml` de la raíz del sitio define el servicio equivalente en Render.
Con el servicio expuesto por HTTPS, compila el sitio apuntándolo:

```sh
PUBLIC_PLAYGROUND_API=https://tu-api.example.com npm run build
```

Si `PUBLIC_PLAYGROUND_API` no está definida en compilación, la página del
Playground muestra el camino local exacto y **no** ofrece ejecución en el
navegador (sin resultados simulados).

## Seguridad

Ejecuta código arbitrario del visitante en un proceso aislado con timeout y
límite de tamaño de cuerpo (64 KiB). No lo desplieges con datos sensibles ni
creas que es un sandbox total: es un prototipo. Restringe `CORS_ORIGIN` al
origen del sitio en producción.
