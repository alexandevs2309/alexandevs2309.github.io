---
sidebar_position: 8
title: 'JSON, HTTP y fecha'
description: 'Referencia de builtins de JSON, HTTP/HTTPS y fecha/hora en BASILISCO 0.8.2 (prototipo), verificada contra el runtime'
---

# JSON, HTTP y fecha

> **Estado:** Experimental/prototipo en 0.8.x. Estas APIs existen en el runtime, pero su madurez y detalles de borde pueden variar. Referencia verificada contra `prototipo/src/evaluador.rs` (0.8.2).

## JSON

| Función | Firma | Retorna | Errores / notas |
|---|---|---|---|
| `json_parsear` | `json_parsear(texto)` | valor (objeto/lista/escalares según JSON) | Error si aridad != 1, si no es texto (`AsignacionIncompatible`) o si el JSON es inválido (`ErrorJson`). |
| `json_intentar_parsear` | `json_intentar_parsear(texto)` | valor parseado o `nulo` | Error si aridad != 1 o si no es texto. Si el JSON es inválido devuelve `nulo` (no lanza error de parseo). |
| `json_serializar` | `json_serializar(valor)` | `texto` JSON | Error si aridad != 1 o si el valor no se puede serializar (`ErrorJson`). |
| `json_obtener` | `json_obtener(objeto, clave)` | valor o `nulo` | Error si aridad != 2. `clave` debe ser texto. Si el primer arg no es objeto o la clave no existe, devuelve `nulo`. |

```bsk
sea obj = json_parsear("{\"nombre\":\"Ada\",\"n\":1}")
mostrar json_obtener(obj, "nombre")   # Ada
mostrar json_serializar(obj)
mostrar json_intentar_parsear("{malo}") # nulo
```

## Fecha / hora

| Función | Firma | Retorna | Errores / notas |
|---|---|---|---|
| `ahora` | `ahora()` | `entero` (timestamp Unix en segundos) | Error si recibe argumentos. No disponible en backend wasm32 (`NoSoportado`). |
| `fecha_actual` | `fecha_actual()` | `texto` (ISO 8601) | Error si recibe argumentos. No disponible en wasm32. |
| `formatear_fecha` | `formatear_fecha(timestamp, formato)` | `texto` | `timestamp` entero (segundos Unix), `formato` texto (strftime). Errores por aridad/tipos, timestamp inválido o formato inválido. No disponible en wasm32. |

```bsk
sea ts = ahora()
mostrar fecha_actual()
mostrar formatear_fecha(ts, "%Y-%m-%d")
```

## HTTP / HTTPS (cliente y servidor, prototipo)

> **Superficie amplia y experimental.** Requiere runtime con soporte de red (no wasm32 para servidor/escucha). Algunas funciones tienen variantes con configuración/TLS. Usa `basilisco analizar` y prueba en tu versión.

### Cliente

| Función | Firma (base) | Retorna | Notas |
|---|---|---|---|
| `http_get` | `http_get(url)` | `texto` (cuerpo) | Error por aridad, URL no texto o error de red. |
| `http_post` | `http_post(url, cuerpo, [content_type])` | `texto` (cuerpo) | Acepta 2 o 3 args. `content_type` por defecto `application/json` cuando se omite. |

### Servidor (bajo nivel / request-response)

| Función | Firma (base) | Retorna | Notas |
|---|---|---|---|
| `http_escuchar` | `http_escuchar(host, puerto)` | `servidor_http` | Crea listener. (Variantes con config/TLS existen en runtime.) |
| `http_aceptar` | `http_aceptar(servidor, ...)` | `conexion_http` | Acepta conexión y parsea request. |
| `http_siguiente` | `http_siguiente(conexion_http)` | valor según estado | Lee/siguiente request en conexión keep-alive. |
| `http_responder` | `http_responder(conexion, status, cuerpo, [content_type])` | `nulo` | Responde y marca la conexión como respondida. |
| `http_responder_archivo` | `http_responder_archivo(conexion, status, ruta, [content_type])` | `nulo` | Sirve archivo como respuesta. |
| `http_responder_chunked` | `http_responder_chunked(...)` | `nulo` | Respuesta chunked (prototipo). |
| `http_responder_inicio` | `http_responder_inicio(...)` | `nulo` | Inicio de respuesta streaming. |
| `http_enviar_chunk` | `http_enviar_chunk(...)` | `nulo` | Envía chunk. |
| `http_responder_fin` | `http_responder_fin(...)` | `nulo` | Cierra respuesta streaming. |
| `http_cerrar_servidor` | `http_cerrar_servidor(servidor_http)` | `nulo` | Cierra listener. |
| `http_servir` | `http_servir(servidor_http, manejador, ...)` | según runtime | Bucle de servicio con handler (2 a 4 args según forma). |

### Inspección de request

| Función | Firma | Retorna | Notas |
|---|---|---|---|
| `http_req_metodo` | `http_req_metodo(conexion)` | `texto` | Método HTTP. |
| `http_req_ruta` | `http_req_ruta(conexion)` | `texto` | Ruta completa (incluye query si hay). |
| `http_req_path` | `http_req_path(conexion)` | `texto` | Solo path (sin query). |
| `http_req_query` | `http_req_query(conexion)` | `texto` | Query string (o vacío). |
| `http_req_cuerpo` | `http_req_cuerpo(conexion)` | `texto` | Cuerpo. |
| `http_req_header` | `http_req_header(conexion, nombre)` | `texto` o `nulo` | Busca header case-insensitive; si no existe devuelve `nulo`. |

### Métricas

| Función | Firma | Retorna | Notas |
|---|---|---|---|
| `http_metricas` | `http_metricas()` | `objeto` | Contadores: `estado`, `requests_total`, `responses_total`, `errors_total`, `active_connections`, `status_2xx/4xx/5xx`, `bytes_out`. |

## Notas de seguridad / límites

- Las operaciones de red/archivo dependen del entorno y permisos.
- `http_*` es superficie de prototipo: valida comportamiento en tu versión antes de usar en producción.
- En wasm32, capacidades de FS/red/fecha pueden no estar disponibles (el runtime devuelve `NoSoportado`).
