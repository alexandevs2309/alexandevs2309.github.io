// API de ejecución del Playground de BASILISCO (portada de la web anterior).
// Sin dependencias: compila el código recibido con el CLI real en un directorio
// temporal por ejecución y devuelve stdout/stderr/código de salida.
// La web solo habilita el botón «Ejecutar» si PUBLIC_PLAYGROUND_API apunta aquí
// en tiempo de compilación (ver README).
import http from 'node:http';
import { execFile } from 'node:child_process';
import { writeFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PORT = Number(process.env.PORT || 8787);
const BIN = process.env.BASILISCO_BIN || 'basilisco';
const ALLOW = process.env.ALLOW_EXEC === '1';
const TIMEOUT = Number(process.env.EXEC_TIMEOUT_MS || 5000);
const MAX_BODY = 64 * 1024;
const CORS = process.env.CORS_ORIGIN || '*';

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': CORS,
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => {
      data += c;
      if (data.length > MAX_BODY) {
        reject(new Error('body_too_large'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/health') {
    return send(res, 200, { ok: true, allowExec: ALLOW });
  }

  if (req.method === 'POST' && url.pathname === '/ejecutar') {
    if (!ALLOW) return send(res, 403, { error: 'Ejecución deshabilitada (define ALLOW_EXEC=1).' });
    try {
      const raw = await readBody(req);
      const { codigo } = JSON.parse(raw || '{}');
      if (typeof codigo !== 'string' || !codigo.trim()) {
        return send(res, 400, { error: 'Código vacío.' });
      }
      const dir = await mkdtemp(join(tmpdir(), 'bsk-'));
      const file = join(dir, 'main.bsk');
      await writeFile(file, codigo, 'utf8');
      // Subcomando real del CLI: `basilisco run <archivo>` (la web anterior
      // invocaba `ejecutar`, alias inexistente en la lista de comandos).
      execFile(BIN, ['run', file], { timeout: TIMEOUT, maxBuffer: 1024 * 1024 }, (err, stdout, stderr) => {
        rm(dir, { recursive: true, force: true }).catch(() => {});
        const code = err && typeof err.code === 'number' ? err.code : 0;
        send(res, 200, { stdout: stdout || '', stderr: stderr || '', code });
      });
    } catch (e) {
      send(res, 400, { error: e.message === 'body_too_large' ? 'Demasiado código.' : 'JSON inválido.' });
    }
    return;
  }

  send(res, 404, { error: 'No encontrado.' });
});

server.listen(PORT, () => {
  console.log(`bsk-exec escuchando en :${PORT} (allowExec=${ALLOW}, bin=${BIN})`);
});
