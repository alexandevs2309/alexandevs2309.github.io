import React, { useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { AlertTriangle, Copy, Check, Play, RotateCcw } from 'lucide-react';
import CodeWindow, { highlightBasiliscoLine } from '../components/basilisco/CodeWindow';
import { PLAYGROUND_EXAMPLES, PROJECT } from '../data/project';

export default function Playground(): React.JSX.Element {
  const [activeId, setActiveId] = useState(PLAYGROUND_EXAMPLES[0].id);
  const [code, setCode] = useState(PLAYGROUND_EXAMPLES[0].code);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState(false);

  // API de ejecución real (playground-server/), solo si se configuró en compilación.
  const { siteConfig } = useDocusaurusContext();
  const apiBase = String(siteConfig.customFields?.playgroundApi ?? '').replace(/\/$/, '');
  const [apiStatus, setApiStatus] = useState<'sin-config' | 'comprobando' | 'en-linea' | 'no-disponible'>(
    apiBase ? 'comprobando' : 'sin-config',
  );
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{ stdout: string; stderr: string; code: number } | null>(null);
  const [runError, setRunError] = useState<string | null>(null);

  useEffect(() => {
    if (!apiBase) return;
    let cancelled = false;
    let current: AbortController | null = null;
    const attempt = async (): Promise<boolean> => {
      current = new AbortController();
      const timer = setTimeout(() => current?.abort(), 10000);
      try {
        const res = await fetch(`${apiBase}/health`, { signal: current.signal });
        const data = await res.json().catch(() => null);
        // El backend responde { ok: true }; allowExec=false explícito sí bloquea.
        return res.ok && data?.allowExec !== false;
      } catch {
        return false;
      } finally {
        clearTimeout(timer);
      }
    };
    (async () => {
      // Render (plan gratuito) duerme el servicio: reintentar ~90 s mientras despierta.
      for (let i = 0; i < 18 && !cancelled; i++) {
        if (await attempt()) {
          if (!cancelled) setApiStatus('en-linea');
          return;
        }
        await new Promise((r) => setTimeout(r, 5000));
      }
      if (!cancelled) setApiStatus('no-disponible');
    })();
    return () => { cancelled = true; current?.abort(); };
  }, [apiBase]);

  const run = async () => {
    if (!apiBase) { setNotice(true); return; }
    setRunning(true);
    setRunError(null);
    setResult(null);
    setNotice(false);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 120000);
    try {
      const res = await fetch(`${apiBase}/ejecutar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codigo: code }),
        signal: ctrl.signal,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(typeof data?.error === 'string' ? data.error : `HTTP ${res.status}`);
      setResult({ stdout: String(data.stdout ?? ''), stderr: String(data.stderr ?? ''), code: Number(data.code ?? 0) });
      setApiStatus('en-linea');
    } catch (e) {
      setApiStatus('no-disponible');
      setRunError(
        e instanceof Error && e.name === 'AbortError'
          ? 'La ejecución superó el tiempo de espera (120 s).'
          : `No se pudo ejecutar vía ${apiBase}: ${e instanceof Error ? e.message : 'error de red'}. Revisa que el servicio bsk-exec esté desplegado y que CORS permita este origen.`,
      );
    } finally {
      clearTimeout(timer);
      setRunning(false);
    }
  };

  const active = useMemo(() => PLAYGROUND_EXAMPLES.find((e) => e.id === activeId)!, [activeId]);
  const lines = code.split('\n');

  const load = (id: string) => {
    const ex = PLAYGROUND_EXAMPLES.find((e) => e.id === id)!;
    setActiveId(id);
    setCode(ex.code);
    setNotice(false);
    setResult(null);
    setRunError(null);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* portapapeles no disponible */ }
  };

  return (
    <Layout
      title="Playground BASILISCO"
      description="Editor de ejemplos reales de BASILISCO 0.8.1. Ejecución real vía API (bsk-exec en Render; puede tardar al despertar); sin resultados simulados.">
      <main className="container py-10 md:py-14">
        <p className="text-caption uppercase tracking-[0.2em] text-basilisco-primary font-semibold">Playground</p>
        <h1 className="font-editorial text-display-md text-basilisco-champagne mt-2 mb-3">Editor de ejemplos</h1>
        {apiBase ? (
          <div className="rounded-[4px] border border-basilisco-primary/40 bg-basilisco-primary/10 p-4 md:p-5 flex gap-3 text-body-sm text-basilisco-champagne max-w-3xl">
            {apiStatus === 'en-linea' ? <Check size={20} className="shrink-0 text-basilisco-primary" /> : <AlertTriangle size={20} className="shrink-0 text-warning" />}
            <p className="m-0">
              {apiStatus === 'en-linea' && (
                <><strong>Ejecución real disponible.</strong> El editor compila tu código con el CLI
                BASILISCO mediante el servicio <code>bsk-exec</code> (<code>playground-server/</code>).
                La salida y el código de salida que veas son los del proceso real.</>
              )}
              {apiStatus === 'comprobando' && (
                <><strong>Despertando el servicio de ejecución…</strong> Render duerme los servicios inactivos: puede tardar hasta ~1 minuto en responder. Si responde, podrás ejecutar el código real.</>
              )}
              {apiStatus === 'no-disponible' && (
                <><strong>La API de ejecución está configurada pero no responde ahora.</strong> Puedes seguir
                usando el editor y la salida de referencia, o ejecutar localmente con{' '}
                <code className="text-basilisco-primary">basilisco run ejemplo.bsk</code>.</>
              )}
            </p>
          </div>
        ) : (
          <div className="rounded-[4px] border border-amber-500/40 bg-amber-500/10 p-4 md:p-5 flex gap-3 text-body-sm text-warning max-w-3xl">
            <AlertTriangle size={20} className="shrink-0 text-warning" />
            <p className="m-0">
              <strong>La ejecución en el navegador no está disponible.</strong> El runtime
              BASILISCO no está desplegado como servicio web (sin <code>PUBLIC_PLAYGROUND_API</code> configurada).
              No simulamos salidas falsas: cada ejemplo muestra su salida verificada y los pasos exactos para ejecutarlo localmente.
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-8" role="tablist" aria-label="Ejemplos precargados">
          {PLAYGROUND_EXAMPLES.map((ex) => (
            <button
              key={ex.id}
              role="tab"
              aria-selected={ex.id === activeId}
              type="button"
              onClick={() => load(ex.id)}
              className={ex.id === activeId ? 'btn-primary' : 'btn-secondary'}>
              {ex.title}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-6 items-start">
          <div>
            <div className="terminal-window shadow-elevation-3">
              <div className="terminal-header">
                <span className="terminal-dot terminal-dot-close" />
                <span className="terminal-dot terminal-dot-minimize" />
                <span className="terminal-dot terminal-dot-maximize" />
                <span className="ml-3 text-caption font-mono text-basilisco-muted">ejemplo.bsk — editable</span>
                <span className="ml-auto flex gap-1">
                  <button type="button" onClick={copy} className="btn-ghost !px-2 !py-1" aria-label="Copiar código">
                    {copied ? <Check size={15} className="text-basilisco-primary" /> : <Copy size={15} />}
                  </button>
                  <button type="button" onClick={() => setCode(active.code)} className="btn-ghost !px-2 !py-1" aria-label="Restablecer ejemplo">
                    <RotateCcw size={15} />
                  </button>
                </span>
              </div>
              <div className="grid grid-cols-[2.5rem_1fr] font-mono text-code">
                <div className="select-none text-right pr-3 py-5 border-r border-basilisco-border/60 leading-relaxed" style={{ color: 'var(--code-lineno)' }}>
                  {lines.map((_, i) => (<div key={i}>{i + 1}</div>))}
                </div>
                <div className="relative">
                  <pre aria-hidden="true" className="m-0 px-4 py-5 leading-relaxed pointer-events-none">
                    {lines.map((l, i) => (<div key={i}>{highlightBasiliscoLine(l, i)}{l === '' ? ' ' : ''}</div>))}
                  </pre>
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck={false}
                    aria-label="Editor de código BASILISCO"
                    className="absolute inset-0 w-full h-full resize-none bg-transparent px-4 py-5 font-mono text-code leading-relaxed text-transparent focus:outline-none"
                    style={{ caretColor: '#00B889' }}
                  />
                </div>
              </div>
            </div>
            <p className="text-caption text-basilisco-muted mt-2">
              Estado del ejemplo activo: {active.state}. Al editar, el resaltado se actualiza en vivo.
            </p>
            <div className="flex flex-wrap gap-3 mt-4">
              <button type="button" className="btn-primary" onClick={run} disabled={running}>
                <Play size={16} /> {running ? 'Ejecutando…' : apiBase ? 'Ejecutar' : 'Ejecutar (ver cómo)'}
              </button>
              <button type="button" className="btn-secondary" onClick={() => setCode(active.code)}>
                <RotateCcw size={16} /> Restablecer
              </button>
            </div>
            {notice && (
              <div className="mt-4 rounded-xl border border-basilisco-primary/40 bg-basilisco-primary/10 p-4 text-body-sm text-basilisco-champagne/90" role="status">
                <p className="font-semibold m-0 mb-2">Ejecución no desplegada en navegador. Para ejecutar este ejemplo de verdad:</p>
                <ol className="list-decimal list-inside space-y-1 m-0">
                  <li>Instala BASILISCO {PROJECT.version}: <code className="text-basilisco-primary">{PROJECT.installScriptSh}</code></li>
                  <li>Guarda el código como <code className="text-basilisco-primary">ejemplo.bsk</code> (copia con el botón superior).</li>
                  <li>Ejecuta: <code className="text-basilisco-primary">basilisco run ejemplo.bsk</code></li>
                </ol>
                <p className="mt-2 mb-0 text-basilisco-muted">
                  Detalle en <Link to="/docs/getting-started/installation" className="link">Instalación</Link> y{' '}
                  <Link to="/docs/runtime/wasm-backend" className="link">backend WASM experimental</Link>.
                </p>
              </div>
            )}
            {(result || runError) && (
              <div className="mt-4 rounded-[4px] border border-basilisco-border bg-basilisco-background p-4 font-mono text-code" role="status" aria-live="polite">
                <div className="flex items-center gap-2 text-caption uppercase tracking-wider text-basilisco-muted">
                  <Play size={13} /> Salida real vía API
                  {result && (
                    <span className={`ml-auto ${result.code === 0 ? 'text-basilisco-primary' : 'text-warning'}`}>exit {result.code}</span>
                  )}
                </div>
                {result?.stdout && <pre className="mt-2 mb-0 whitespace-pre-wrap text-basilisco-champagne">{result.stdout}</pre>}
                {result?.stderr && <pre className="mt-2 mb-0 whitespace-pre-wrap text-warning">{result.stderr}</pre>}
                {runError && <p className="mt-2 mb-0 text-warning">{runError}</p>}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <CodeWindow code={active.code} title={`${active.id}.bsk (referencia)`} output={active.output} />
            <div className="card">
              <h2 className="text-heading-sm text-basilisco-champagne m-0 mb-3">Panel de salida (verificada)</h2>
              <p className="text-body-sm text-basilisco-muted m-0">
                La salida mostrada corresponde a la ejecución real documentada de este ejemplo con
                BASILISCO {PROJECT.version}. Si modificas el código, la salida de referencia ya no
                aplica: ejecútalo localmente para obtener la salida real de tus cambios.
              </p>
              <div className="mt-4 font-mono text-code rounded-lg bg-basilisco-background border border-basilisco-border p-4">
                <span className="text-basilisco-muted">$ </span>basilisco run ejemplo.bsk
                <div className="text-basilisco-champagne mt-1">{active.output}</div>
              </div>
            </div>
            <div className="card">
              <h2 className="text-heading-sm text-basilisco-champagne m-0 mb-3">Investigación WASM — conclusión honesta</h2>
              <p className="text-body-sm text-basilisco-muted m-0">
                Existe un backend WebAssembly experimental (<code className="text-basilisco-primary">wasm32-unknown-unknown</code>)
                con cobertura limitada que rechaza FFI (BAS-7124).{' '}
                {apiBase ? (
                  <>La ejecución del editor usa el servicio <code className="text-basilisco-primary">bsk-exec</code> (CLI real, ver <code>playground-server/</code>), no una simulación.</>
                ) : (
                  <>No hay un servicio de ejecución desplegado para esta web, así que no afirmamos ejecución en navegador hasta que el runtime auténtico esté integrado y probado.</>
                )}
              </p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
