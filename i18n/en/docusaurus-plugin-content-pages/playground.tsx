import React, { useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { AlertTriangle, Copy, Check, Play, RotateCcw } from 'lucide-react';
import CodeWindow, { highlightBasiliscoLine } from '@site/src/components/basilisco/CodeWindow';
import { PLAYGROUND_EXAMPLES, PROJECT } from '@site/src/data/project.en';

export default function Playground(): React.JSX.Element {
  const [activeId, setActiveId] = useState(PLAYGROUND_EXAMPLES[0].id);
  const [code, setCode] = useState(PLAYGROUND_EXAMPLES[0].code);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState(false);

  // Real execution API (playground-server/), only if configured at build time.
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
          ? 'Execution exceeded the time limit (120 s).'
          : `Could not execute via ${apiBase}: ${e instanceof Error ? e.message : 'network error'}. Check that the bsk-exec service is deployed and that CORS allows this origin.`,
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
    } catch { /* clipboard not available */ }
  };

  return (
    <Layout
      title="BASILISCO Playground"
      description="Editor of real BASILISCO 0.8.1 examples. Real execution via API (bsk-exec on Render; may take a while to wake up); no simulated outputs.">
      <main className="container py-10 md:py-14">
        <p className="text-caption uppercase tracking-[0.2em] text-basilisco-primary font-semibold">Playground</p>
        <h1 className="font-editorial text-display-md text-basilisco-champagne mt-2 mb-3">Example editor</h1>
        {apiBase ? (
          <div className="rounded-[4px] border border-basilisco-primary/40 bg-basilisco-primary/10 p-4 md:p-5 flex gap-3 text-body-sm text-basilisco-champagne max-w-3xl">
            {apiStatus === 'en-linea' ? <Check size={20} className="shrink-0 text-basilisco-primary" /> : <AlertTriangle size={20} className="shrink-0 text-warning" />}
            <p className="m-0">
              {apiStatus === 'en-linea' && (
                <><strong>Real execution available.</strong> The editor compiles your code with the BASILISCO
                CLI through the <code>bsk-exec</code> service (<code>playground-server/</code>).
                The output and exit code you see are from the real process.</>
              )}
              {apiStatus === 'comprobando' && (
                <><strong>Waking up the execution service…</strong> Render sleeps idle services: it may take up to ~1 minute to respond. If it responds, you will be able to run real code.</>
              )}
              {apiStatus === 'no-disponible' && (
                <><strong>The execution API is configured but is not responding right now.</strong> You can still
                use the editor and the reference output, or run locally with{' '}
                <code className="text-basilisco-primary">basilisco run ejemplo.bsk</code>.</>
              )}
            </p>
          </div>
        ) : (
          <div className="rounded-[4px] border border-amber-500/40 bg-amber-500/10 p-4 md:p-5 flex gap-3 text-body-sm text-warning max-w-3xl">
            <AlertTriangle size={20} className="shrink-0 text-warning" />
            <p className="m-0">
              <strong>In-browser execution is not available.</strong> The BASILISCO runtime
              is not deployed as a web service (<code>PUBLIC_PLAYGROUND_API</code> is not configured).
              We do not simulate fake outputs: each example shows its verified output and the exact steps to run it locally.
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-8" role="tablist" aria-label="Preloaded examples">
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
                  <button type="button" onClick={copy} className="btn-ghost !px-2 !py-1" aria-label="Copy code">
                    {copied ? <Check size={15} className="text-basilisco-primary" /> : <Copy size={15} />}
                  </button>
                  <button type="button" onClick={() => setCode(active.code)} className="btn-ghost !px-2 !py-1" aria-label="Reset example">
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
                    aria-label="BASILISCO code editor"
                    className="absolute inset-0 w-full h-full resize-none bg-transparent px-4 py-5 font-mono text-code leading-relaxed text-transparent focus:outline-none"
                    style={{ caretColor: '#00B889' }}
                  />
                </div>
              </div>
            </div>
            <p className="text-caption text-basilisco-muted mt-2">
              Active example status: {active.state}. When you edit, syntax highlighting updates live.
            </p>
            <div className="flex flex-wrap gap-3 mt-4">
              <button type="button" className="btn-primary" onClick={run} disabled={running}>
                <Play size={16} /> {running ? 'Running…' : apiBase ? 'Run' : 'Run (see how)'}
              </button>
              <button type="button" className="btn-secondary" onClick={() => setCode(active.code)}>
                <RotateCcw size={16} /> Reset
              </button>
            </div>
            {notice && (
              <div className="mt-4 rounded-xl border border-basilisco-primary/40 bg-basilisco-primary/10 p-4 text-body-sm text-basilisco-champagne/90" role="status">
                <p className="font-semibold m-0 mb-2">Execution is not deployed in the browser. To run this example for real:</p>
                <ol className="list-decimal list-inside space-y-1 m-0">
                  <li>Install BASILISCO {PROJECT.version}: <code className="text-basilisco-primary">{PROJECT.installScriptSh}</code></li>
                  <li>Save the code as <code className="text-basilisco-primary">ejemplo.bsk</code> (copy it with the button above).</li>
                  <li>Run: <code className="text-basilisco-primary">basilisco run ejemplo.bsk</code></li>
                </ol>
                <p className="mt-2 mb-0 text-basilisco-muted">
                  Details in <Link to="/docs/getting-started/installation" className="link">Installation</Link> and the{' '}
                  <Link to="/docs/runtime/wasm-backend" className="link">experimental WASM backend</Link>.
                </p>
              </div>
            )}
            {(result || runError) && (
              <div className="mt-4 rounded-[4px] border border-basilisco-border bg-basilisco-background p-4 font-mono text-code" role="status" aria-live="polite">
                <div className="flex items-center gap-2 text-caption uppercase tracking-wider text-basilisco-muted">
                  <Play size={13} /> Real output via API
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
            <CodeWindow code={active.code} title={`${active.id}.bsk (reference)`} output={active.output} />
            <div className="card">
              <h2 className="text-heading-sm text-basilisco-champagne m-0 mb-3">Output panel (verified)</h2>
              <p className="text-body-sm text-basilisco-muted m-0">
                The output shown corresponds to the documented real execution of this example with
                BASILISCO {PROJECT.version}. If you modify the code, the reference output no longer
                applies: run it locally to get the real output of your changes.
              </p>
              <div className="mt-4 font-mono text-code rounded-lg bg-basilisco-background border border-basilisco-border p-4">
                <span className="text-basilisco-muted">$ </span>basilisco run ejemplo.bsk
                <div className="text-basilisco-champagne mt-1">{active.output}</div>
              </div>
            </div>
            <div className="card">
              <h2 className="text-heading-sm text-basilisco-champagne m-0 mb-3">WASM investigation — honest conclusion</h2>
              <p className="text-body-sm text-basilisco-muted m-0">
                An experimental WebAssembly backend exists (<code className="text-basilisco-primary">wasm32-unknown-unknown</code>)
                with limited coverage that rejects FFI (BAS-7124).{' '}
                {apiBase ? (
                  <>The editor execution uses the <code className="text-basilisco-primary">bsk-exec</code> service (real CLI, see <code>playground-server/</code>), not a simulation.</>
                ) : (
                  <>There is no execution service deployed for this website, so we do not claim in-browser execution until the authentic runtime is integrated and tested.</>
                )}
              </p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
