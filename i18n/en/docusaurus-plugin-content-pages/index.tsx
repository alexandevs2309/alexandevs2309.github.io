import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Github, Terminal } from 'lucide-react';
import CodeWindow from '@site/src/components/basilisco/CodeWindow';
import { HERO_EXAMPLE, HERO_OUTPUT, PROJECT } from '@site/src/data/project.en';

function HexMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5" fill="none" strokeWidth="4" style={{ stroke: 'var(--color-primary)' }} />
      <text x="32" y="42" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="26" style={{ fill: 'var(--color-champagne)' }}>B</text>
    </svg>
  );
}

function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="flex items-center gap-3 border border-basilisco-border bg-basilisco-background/80 px-4 py-3 font-mono text-code overflow-x-auto">
      <Terminal size={16} className="text-basilisco-primary shrink-0" />
      <code className="whitespace-nowrap text-basilisco-champagne/90">{command}</code>
      <button type="button" onClick={doCopy} className="ml-auto shrink-0 text-basilisco-muted hover:text-basilisco-primary transition-colors p-1" aria-label="Copy installation command">
        {copied ? <Check size={16} className="text-basilisco-primary" /> : <Copy size={16} />}
      </button>
      {copied && <span className="text-caption text-basilisco-primary shrink-0">Copied</span>}
    </div>
  );
}

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

const KEYWORDS = [
  'funcion', 'sea', 'retornar', 'mostrar', 'si · sino si', 'mientras', 'para cada',
  'usar · publico', 'entero', 'exact decimal', 'texto', 'coincidir',
  'intentar · rescatar', 'run', 'analizar', 'formatear', 'bsk',
];

const SPECIMEN_NOTES = [
  {
    ref: 'a',
    title: 'funcion — declared in Spanish',
    text: 'The keyword, the explicit return, and the call share the same language. No translation at the surface: the language reads the way you think.',
  },
  {
    ref: 'b',
    title: 'sea — mutable, inferred type',
    text: 'sea suma = 0 infers entero and allows reassignment. An explicit annotation exists (var nombre: tipo) when the contract requires it.',
  },
  {
    ref: 'c',
    title: 'para cada — iteration (experimental)',
    text: 'Iterates over the list without manual indexes. It is an experimental extension of the 0.8.x line: the guaranteed v0.4 profile is built with mientras.',
  },
  {
    ref: 'd',
    title: 'mostrar — direct output',
    text: 'mostrar prints the program result. This is the same example used in the Playground and in chapter 3 of the Learn path.',
  },
];

const STATUS_ROWS = [
  {
    n: '01',
    badge: 'badge-stable',
    badgeLabel: 'Guaranteed',
    title: 'v0.4 profile',
    text: 'Bounded subset with expected behavior (ADR-0015). It is the verification reference, not the limit of the language: basic syntax, primitive types, modules, and core CLI.',
  },
  {
    n: '02',
    badge: 'badge-experimental',
    badgeLabel: 'Experimental',
    title: '0.8.x line in development',
    text: 'Generics, structs/enums/traits, coincidir, concurrency, FFI, and native/WASM backends evolve with varying coverage by area and by engine. Each page labels it.',
  },
  {
    n: '03',
    badge: 'badge-deprecated',
    badgeLabel: 'Not certified',
    title: 'Outside the guarantee',
    text: 'No task cancellation/timeout, FFI without sandbox or callbacks, no public production registry by default, and no Windows ARM64 binary in 0.8.2.',
  },
];

const ROUTES = [
  {
    n: '01',
    title: 'Learn',
    text: 'A 14-chapter path: goal, explanation, runnable example, expected output, and common mistakes. From the first hola.bsk to FFI.',
    to: '/learn/intro',
    cta: 'Start with chapter 1',
  },
  {
    n: '02',
    title: 'Documentation',
    text: 'Language guide, syntax reference, types, runtime, concurrency, FFI, CLI, and troubleshooting — versioned (0.8.2 / next).',
    to: '/docs/intro',
    cta: 'Explore the documentation',
  },
  {
    n: '03',
    title: 'Ecosystem',
    text: 'CLI, VS Code extension, packages, and developer tools, each piece with its verified real status.',
    to: '/ecosystem/',
    cta: 'See the ecosystem',
  },
];

export default function Home(): React.JSX.Element {
  const espiral = useBaseUrl('/img/mascota-espiral.webp');
  const docsLatest = useBaseUrl('/docs/intro');
  const docsNext = useBaseUrl('/docs/next/intro');
  const docsV081 = useBaseUrl('/docs/0.8.1/intro');
  return (
    <MotionConfig reducedMotion="user">
      <Layout
        title="BASILISCO — A programming language in Spanish"
        description="BASILISCO 0.8.2: an open-source programming language in Spanish, in active development. Write clear code, try it fast, and use real tools.">
        <main>
          {/* ——— META RAIL ——— */}
          <div className="border-b border-basilisco-border">
            <div className="container flex items-center gap-x-8 overflow-x-auto py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-basilisco-muted whitespace-nowrap">
              <span className="flex items-center gap-2"><HexMark size={16} /> Language</span>
              <span>Profile <span className="text-basilisco-primary">v0.4 guaranteed (subset)</span></span>
              <span>Apache-2.0</span>
              <span>0.x — active development</span>
              <span className="ml-auto flex items-center gap-3">
                <span className="hidden md:inline">Built in Rust</span>
                <label className="flex items-center gap-2 text-basilisco-muted">
                  <span className="hidden sm:inline">Version</span>
                  <select
                    className="bg-basilisco-surface border border-basilisco-border text-basilisco-champagne font-mono text-[11px] uppercase tracking-[0.12em] rounded-[4px] px-2 py-1 outline-none cursor-pointer"
                    defaultValue={docsLatest}
                    onChange={(e) => { window.location.href = e.target.value; }}
                    aria-label="Select documentation version">
                    <option value={docsLatest}>v0.8.2 (latest)</option>
                    <option value={docsV081}>v0.8.1</option>
                    <option value={docsNext}>Next</option>
                  </select>
                </label>
              </span>
            </div>
          </div>

          {/* ——— TYPOGRAPHIC HERO ——— */}
          <section className="blueprint-grid relative overflow-hidden border-b border-basilisco-border">
            <div className="container relative pt-14 pb-16 md:pt-20 md:pb-24">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="m-0 font-editorial font-bold leading-[0.9] tracking-[-0.02em] text-basilisco-champagne text-[clamp(3.8rem,13vw,11.5rem)] select-none"
                aria-label="BASILISCO">
                <span className="text-basilisco-primary">B</span>ASILISC<span
                  aria-hidden="true"
                  className="inline-block overflow-hidden rounded-full align-baseline bg-basilisco-surface"
                  style={{
                    width: '0.76em',
                    height: '0.76em',
                    border: '0.035em solid rgba(0,184,137,0.85)',
                    transform: 'translateY(0.012em)',
                    margin: '0 0.01em',
                  }}>
                  <img
                    src={espiral}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </span><span className="text-basilisco-primary">.</span>
              </motion.h1>

              <div className="grid lg:grid-cols-12 gap-10 mt-10 md:mt-14">
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6 m-0 font-editorial italic text-basilisco-champagne/95 text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.25] text-balance">
                  “A programming language in Spanish. Real engineering. Freedom to build.”
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6">
                  <p className="text-body-lg text-basilisco-muted m-0">
                    BASILISCO is an open-source programming language in Spanish, in active development.
                    It's built so you can write clear code, try it fast, and use real tools
                    (CLI and editor) while the language evolves with transparency.
                  </p>
                  <div className="flex flex-wrap gap-3 mt-7">
                    <Link className="btn-primary" to="/playground">
                      Try it without installing <ArrowRight size={16} />
                    </Link>
                    <Link className="btn-secondary" to="/learn/intro">Start the tutorial</Link>
                    <a className="btn-ghost" href={PROJECT.repoUrl} target="_blank" rel="noopener noreferrer">
                      <Github size={16} /> GitHub
                    </a>
                  </div>
                  <div className="mt-7">
                    <CopyCommand command={PROJECT.installScriptSh} />
                    <p className="mt-2 text-caption text-basilisco-muted">
                      Linux/macOS · Also with Cargo: <code className="text-basilisco-primary">cargo install basilisco</code> (Rust 1.94+)
                    </p>
                  </div>
                </motion.div>

              </div>
            </div>
          </section>

          {/* ——— KEYWORD TICKER ——— */}
          <div className="border-b border-basilisco-border overflow-hidden py-3" aria-hidden="true">
            <div className="animate-marquee flex w-max items-center gap-10 font-mono text-[12px] uppercase tracking-[0.22em] text-basilisco-muted">
              {[...KEYWORDS, ...KEYWORDS].map((k, i) => (
                <span key={i} className="flex items-center gap-10">
                  <span>{k}</span>
                  <span className="text-basilisco-primary text-[9px]">◆</span>
                </span>
              ))}
            </div>
          </div>

          {/* ——— ANNOTATED SPECIMEN ——— */}
          <section className="border-b border-basilisco-border">
            <div className="container py-16 md:py-24">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">Specimen 01 — real code</p>
                    <h2 className="font-editorial text-display-sm text-basilisco-champagne mt-3 mb-0">promedio.bsk, annotated</h2>
                  </div>
                  <p className="font-mono text-caption text-basilisco-muted m-0">
                    $ basilisco run promedio.bsk <span className="text-basilisco-primary">→ {HERO_OUTPUT}</span>
                  </p>
                </div>
              </Reveal>
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <Reveal className="lg:col-span-7">
                  <CodeWindow code={HERO_EXAMPLE} title="promedio.bsk" output={`→ ${HERO_OUTPUT}`} outputLabel="Verified output" />
                  <p className="mt-3 text-caption text-basilisco-muted">
                    Runnable with BASILISCO {PROJECT.version} on both VM and Tree-Walk. <code className="text-basilisco-primary">para cada</code> is experimental (note c).
                  </p>
                </Reveal>
                <div className="lg:col-span-5">
                  {SPECIMEN_NOTES.map((n, i) => (
                    <Reveal key={n.ref} delay={i * 0.08}>
                      <div className="flex gap-4 py-5 border-t border-basilisco-border first:border-t-0 lg:first:border-t">
                        <span className="font-mono text-basilisco-primary border border-basilisco-primary/40 rounded-full w-7 h-7 shrink-0 flex items-center justify-center text-[12px]">{n.ref}</span>
                        <div>
                          <h3 className="text-heading-sm text-basilisco-champagne m-0">{n.title}</h3>
                          <p className="text-body-sm text-basilisco-muted mt-1.5 mb-0">{n.text}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ——— HONEST STATUS AS A TECHNICAL SHEET ——— */}
          <section className="border-b border-basilisco-border">
            <div className="container py-16 md:py-24">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">Technical sheet</p>
                    <h2 className="font-editorial text-display-sm text-basilisco-champagne mt-3 mb-0">Honest project status</h2>
                  </div>
                  <Link to="/status" className="inline-flex items-center gap-2 link text-body-sm">
                    Full status and limitations <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
              <div className="border-t border-basilisco-border">
                {STATUS_ROWS.map((r, i) => (
                  <Reveal key={r.n} delay={i * 0.06}>
                    <div className="spec-row group grid md:grid-cols-12 gap-4 md:gap-6 items-baseline py-7 border-b border-basilisco-border px-2 -mx-2">
                      <span className="md:col-span-1 font-editorial text-3xl text-basilisco-primary group-hover:text-basilisco-primary transition-colors">{r.n}</span>
                      <h3 className="md:col-span-4 font-editorial text-heading-lg text-basilisco-champagne m-0">{r.title}</h3>
                      <p className="md:col-span-5 text-body-sm text-basilisco-muted m-0">{r.text}</p>
                      <span className="md:col-span-2 md:text-right"><span className={r.badge}>{r.badgeLabel}</span></span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ——— ARCHITECTURE BLUEPRINT ——— */}
          <section className="border-b border-basilisco-border">
            <div className="container py-16 md:py-24">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">Blueprint 02 — Execution architecture</p>
                <h2 className="font-editorial text-display-sm text-basilisco-champagne mt-3 mb-10 max-w-2xl">
                  From text to execution, with verification at every gate
                </h2>
              </Reveal>
              <Reveal>
                <div className="blueprint-grid relative border border-basilisco-border bg-basilisco-surface/40 p-6 md:p-10">
                  <span className="corner-plus" aria-hidden="true">+</span>
                  <span className="corner-plus corner-plus--tr" aria-hidden="true">+</span>
                  <span className="corner-plus corner-plus--bl" aria-hidden="true">+</span>
                  <span className="corner-plus corner-plus--br" aria-hidden="true">+</span>
                  <div className="flex flex-wrap items-center gap-y-4 font-mono">
                    {['Lexer', 'Parser', 'Semantic', 'HIR', 'MIR', 'VM'].map((s, i, arr) => (
                      <React.Fragment key={s}>
                        <span className={`px-4 py-2.5 border text-body-sm font-semibold ${s === 'VM' ? 'border-basilisco-primary bg-basilisco-primary/10 text-primary-deep' : 'border-basilisco-border text-basilisco-champagne bg-basilisco-background/70'}`}>
                          {s}
                        </span>
                        {i < arr.length - 1 && <span className="w-6 md:w-10 h-px bg-basilisco-muted/50 relative" aria-hidden="true"><span className="absolute -right-0 -top-[3px] text-basilisco-muted/70 text-[10px]">▸</span></span>}
                      </React.Fragment>
                    ))}
                  </div>
                  <p className="font-mono text-caption text-basilisco-muted mt-4 mb-0">
                    gates <span className="text-basilisco-primary">gate_hir()</span> · <span className="text-basilisco-primary">gate_mir()</span> — verification before execution · VM with step/depth limits and a basic optimizer
                  </p>
                  <div className="grid md:grid-cols-3 gap-px bg-basilisco-border border border-basilisco-border mt-8">
                    {[
                      { tag: 'Route A · default', name: 'VM (MIR)', detail: 'Preferred engine', cls: 'text-basilisco-primary border-basilisco-primary/50' },
                      { tag: 'Route B · fallback', name: 'Tree-Walk', detail: '--motor=arbol', cls: 'text-basilisco-champagne border-basilisco-border' },
                      { tag: 'Route C · experimental', name: 'Native / WASM', detail: 'Reject FFI — BAS-7124', cls: 'text-warning border-amber-500/40' },
                    ].map((r) => (
                      <div key={r.name} className="bg-basilisco-background/80 p-5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-basilisco-muted">{r.tag}</span>
                        <div className={`mt-2 inline-block border border-dashed px-3 py-1 font-mono text-body-sm font-semibold ${r.cls}`}>{r.name}</div>
                        <p className="text-body-sm text-basilisco-muted mt-2 mb-0">{r.detail}</p>
                      </div>
                    ))}
                  </div>
                  <Link to="/language/execution/" className="inline-flex items-center gap-2 mt-8 link text-body-sm">
                    Read the full architecture <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ——— ROUTE INDEX ——— */}
          <section>
            <div className="container py-16 md:py-24">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">Index</p>
                <h2 className="font-editorial text-display-sm text-basilisco-champagne mt-3 mb-10">Three ways in</h2>
              </Reveal>
              <div className="border-t border-basilisco-border">
                {ROUTES.map((r, i) => (
                  <Reveal key={r.title} delay={i * 0.06}>
                    <Link to={r.to} className="route-row group flex items-baseline gap-5 md:gap-10 py-8 border-b border-basilisco-border no-underline -mx-2 px-2">
                      <span className="font-editorial text-2xl md:text-3xl text-basilisco-primary group-hover:text-basilisco-primary transition-colors shrink-0">{r.n}</span>
                      <span className="flex-1 min-w-0">
                        <span className="block font-editorial font-semibold text-basilisco-champagne text-[clamp(2rem,5vw,3.4rem)] leading-none group-hover:text-basilisco-primary transition-colors">{r.title}</span>
                        <span className="block text-body-sm text-basilisco-muted mt-3 max-w-xl">{r.text}</span>
                      </span>
                      <span className="hidden sm:flex flex-col items-end gap-2 shrink-0">
                        <span className="text-basilisco-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"><ArrowUpRight size={28} /></span>
                        <span className="font-mono text-caption text-basilisco-muted">{r.cta}</span>
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>

              <Reveal>
                <div className="mt-16 grid lg:grid-cols-12 gap-8 items-end border-t border-basilisco-border pt-12">
                  <div className="lg:col-span-7">
                    <h3 className="font-editorial text-basilisco-champagne m-0 leading-[1.1] text-[clamp(1.8rem,4vw,3rem)]">
                      Write your first <span className="font-mono italic text-basilisco-primary not-italic">.bsk</span> today.
                    </h3>
                    <p className="text-body text-basilisco-muted mt-4 max-w-xl mb-0">
                      The Playground really runs your code with the BASILISCO CLI through the
                      <code className="text-basilisco-primary"> bsk-exec</code> service (if it's asleep, it may take a few seconds to wake up).
                      You can also copy, save as <code className="text-basilisco-primary">ejemplo.bsk</code>, and
                      run it with <code className="text-basilisco-primary">basilisco run ejemplo.bsk</code>.
                    </p>
                  </div>
                  <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
                    <Link className="btn-primary" to="/playground">Open the Playground</Link>
                    <Link className="btn-secondary" to="/examples">See examples</Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </main>
      </Layout>
    </MotionConfig>
  );
}
