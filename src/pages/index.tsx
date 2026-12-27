import React, { useState } from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Github, Terminal } from 'lucide-react';
import CodeWindow from '../components/basilisco/CodeWindow';
import { HERO_EXAMPLE, HERO_OUTPUT, PROJECT } from '../data/project';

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
      <button type="button" onClick={doCopy} className="ml-auto shrink-0 text-basilisco-muted hover:text-basilisco-primary transition-colors p-1" aria-label="Copiar comando de instalación">
        {copied ? <Check size={16} className="text-basilisco-primary" /> : <Copy size={16} />}
      </button>
      {copied && <span className="text-caption text-basilisco-primary shrink-0">Copiado</span>}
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
  'usar · publico', 'entero', 'decimal exacto', 'texto', 'coincidir',
  'intentar · rescatar', 'run', 'analizar', 'formatear', 'bsk',
];

const SPECIMEN_NOTES = [
  {
    ref: 'a',
    title: 'funcion — declarado en español',
    text: 'La palabra clave, el retorno explícito y la llamada comparten idioma. Sin traducción en la superficie: el lenguaje se lee como se piensa.',
  },
  {
    ref: 'b',
    title: 'sea — mutable, tipo inferido',
    text: 'sea suma = 0 infiere entero y permite reasignar. La anotación explícita existe (var nombre: tipo) cuando el contrato lo pide.',
  },
  {
    ref: 'c',
    title: 'para cada — iteración (experimental)',
    text: 'Recorre la lista sin índices manuales. Es extensión experimental de la línea 0.8.x: el perfil v0.4 aprobado se construye con mientras.',
  },
  {
    ref: 'd',
    title: 'mostrar — salida directa',
    text: 'mostrar imprime el resultado del programa. El mismo ejemplo es el del Playground y del capítulo 3 del itinerario Aprender.',
  },
];

const STATUS_ROWS = [
  {
    n: '01',
    badge: 'badge-stable',
    badgeLabel: 'Garantizado',
    title: 'Perfil v0.4',
    text: 'Contrato acotado aprobado por ADR-0015 y verificado por 9 suites de aceptación: sintaxis básica, tipos primitivos, arreglos/listas, funciones y CLI núcleo. No declara estable el lenguaje completo; módulos y concurrencia quedan fuera del perfil.',
  },
  {
    n: '02',
    badge: 'badge-experimental',
    badgeLabel: 'Experimental',
    title: 'Línea 0.8.x en desarrollo',
    text: 'Genéricos, structs/enums/traits, coincidir, concurrencia, FFI y backends nativo/WASM evolucionan con cobertura variable por área y por motor. Se etiqueta en cada página.',
  },
  {
    n: '03',
    badge: 'badge-deprecated',
    badgeLabel: 'No certificado',
    title: 'Fuera de garantía',
    text: 'Sin cancelación forzosa de tareas, FFI sin sandbox ni callbacks/structs, sin registro público productivo por defecto y sin binarios macOS Intel / Windows ARM64 en 0.8.2.',
  },
];

const ROUTES = [
  {
    n: '01',
    title: 'Aprender',
    text: 'Itinerario de 14 capítulos: objetivo, explicación, ejemplo ejecutable, salida esperada y errores frecuentes. Del primer hola.bsk al FFI.',
    to: '/learn/intro',
    cta: 'Empezar por el capítulo 1',
  },
  {
    n: '02',
    title: 'Documentación',
    text: 'Guía del lenguaje, referencia de sintaxis, tipos, runtime, concurrencia, FFI, CLI y solución de problemas — versionada (0.8.2 / next).',
    to: '/docs/intro',
    cta: 'Explorar la documentación',
  },
  {
    n: '03',
    title: 'Ecosistema',
    text: 'CLI, extensión de VS Code, paquetes y herramientas de desarrollo, cada pieza con su estado real verificado.',
    to: '/ecosystem/',
    cta: 'Ver el ecosistema',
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
        title="BASILISCO — Lenguaje de programación en español"
        description="BASILISCO 0.8.2: lenguaje de programación en español, open source y en desarrollo. Escribe código claro, pruébalo rápido y usa herramientas reales.">
        <Head>
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: PROJECT.name,
              description: PROJECT.tagline,
              applicationCategory: 'DeveloperApplication',
              operatingSystem: 'Linux, macOS, Windows',
              softwareVersion: PROJECT.version,
              license: PROJECT.license,
              url: 'https://basilisco.lat/',
              codeRepository: PROJECT.repoUrl,
              downloadUrl: PROJECT.releasesUrl,
              sameAs: [
                PROJECT.repoUrl,
                PROJECT.cratesUrl,
                PROJECT.docsRsUrl,
                PROJECT.marketplaceUrl,
              ],
            })}
          </script>
        </Head>
        <main>
          {/* ——— RIEL META ——— */}
          <div className="border-b border-basilisco-border">
            <div className="container flex items-center gap-x-8 overflow-x-auto py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-basilisco-muted whitespace-nowrap">
              <span className="flex items-center gap-2"><HexMark size={16} /> Lenguaje</span>
              <span>Perfil <span className="text-basilisco-primary">v0.4 aprobado (ADR-0015)</span></span>
              <span>Apache-2.0</span>
              <span>0.x — desarrollo activo</span>
              <span className="ml-auto flex items-center gap-3">
                <span className="hidden md:inline">Implementado en Rust</span>
                <label className="flex items-center gap-2 text-basilisco-muted">
                  <span className="hidden sm:inline">Versión</span>
                  <select
                    className="bg-basilisco-surface border border-basilisco-border text-basilisco-champagne font-mono text-[11px] uppercase tracking-[0.12em] rounded-[4px] px-2 py-1 outline-none cursor-pointer"
                    defaultValue={docsLatest}
                    onChange={(e) => { window.location.href = e.target.value; }}
                    aria-label="Seleccionar versión de la documentación">
                    <option value={docsLatest}>v0.8.2 (actual)</option>
                    <option value={docsV081}>v0.8.1</option>
                    <option value={docsNext}>Next</option>
                  </select>
                </label>
              </span>
            </div>
          </div>

          {/* ——— HERO TIPOGRÁFICO ——— */}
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
                  «Un lenguaje de programación en español. Ingeniería real. Libertad para construir.»
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6">
                  <p className="text-body-lg text-basilisco-muted m-0">
                    BASILISCO es un lenguaje de programación en español, open source y en desarrollo.
                    Está pensado para que escribas código claro, lo pruebes rápido y uses herramientas
                    reales (CLI y editor) mientras el lenguaje evoluciona con transparencia.
                  </p>
                  <div className="flex flex-wrap gap-3 mt-7">
                    <Link className="btn-primary" to="/playground">
                      Pruébalo sin instalar <ArrowRight size={16} />
                    </Link>
                    <Link className="btn-secondary" to="/learn/intro">Empieza el tutorial</Link>
                    <a className="btn-ghost" href={PROJECT.repoUrl} target="_blank" rel="noopener noreferrer">
                      <Github size={16} /> GitHub
                    </a>
                  </div>
                  <div className="mt-7">
                    <CopyCommand command={PROJECT.installScriptSh} />
                    <p className="mt-2 text-caption text-basilisco-muted">
                      Linux/macOS · También con Cargo: <code className="text-basilisco-primary">cargo install basilisco</code> (Rust 1.94+)
                    </p>
                  </div>
                </motion.div>

              </div>
            </div>
          </section>

          {/* ——— TICKER DE KEYWORDS ——— */}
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

          {/* ——— ESPÉCIMEN ANOTADO ——— */}
          <section className="border-b border-basilisco-border">
            <div className="container py-16 md:py-24">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">Espécimen 01 — código real</p>
                    <h2 className="font-editorial text-display-sm text-basilisco-champagne mt-3 mb-0">promedio.bsk, anotado</h2>
                  </div>
                  <p className="font-mono text-caption text-basilisco-muted m-0">
                    $ basilisco run promedio.bsk <span className="text-basilisco-primary">→ {HERO_OUTPUT}</span>
                  </p>
                </div>
              </Reveal>
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <Reveal className="lg:col-span-7">
                  <CodeWindow code={HERO_EXAMPLE} title="promedio.bsk" output={`→ ${HERO_OUTPUT}`} outputLabel="Salida verificada" />
                  <p className="mt-3 text-caption text-basilisco-muted">
                    Ejecutable con BASILISCO {PROJECT.version} en VM y Tree-Walk. <code className="text-basilisco-primary">para cada</code> es experimental (nota c).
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

          {/* ——— ESTADO HONESTO COMO FICHA TÉCNICA ——— */}
          <section className="border-b border-basilisco-border">
            <div className="container py-16 md:py-24">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">Ficha técnica</p>
                    <h2 className="font-editorial text-display-sm text-basilisco-champagne mt-3 mb-0">Estado honesto del proyecto</h2>
                  </div>
                  <Link to="/status" className="inline-flex items-center gap-2 link text-body-sm">
                    Estado completo y limitaciones <ArrowRight size={14} />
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

          {/* ——— PLANO DE ARQUITECTURA ——— */}
          <section className="border-b border-basilisco-border">
            <div className="container py-16 md:py-24">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">Plano 02 — Arquitectura de ejecución</p>
                <h2 className="font-editorial text-display-sm text-basilisco-champagne mt-3 mb-10 max-w-2xl">
                  Del texto a la ejecución, con verificación en cada puerta
                </h2>
              </Reveal>
              <Reveal>
                <div className="blueprint-grid relative border border-basilisco-border bg-basilisco-surface/40 p-6 md:p-10">
                  <span className="corner-plus" aria-hidden="true">+</span>
                  <span className="corner-plus corner-plus--tr" aria-hidden="true">+</span>
                  <span className="corner-plus corner-plus--bl" aria-hidden="true">+</span>
                  <span className="corner-plus corner-plus--br" aria-hidden="true">+</span>
                  <div className="flex flex-wrap items-center gap-y-4 font-mono">
                    {['Lexer', 'Parser', 'Semántico', 'HIR', 'MIR', 'VM'].map((s, i, arr) => (
                      <React.Fragment key={s}>
                        <span className={`px-4 py-2.5 border text-body-sm font-semibold ${s === 'VM' ? 'border-basilisco-primary bg-basilisco-primary/10 text-primary-deep' : 'border-basilisco-border text-basilisco-champagne bg-basilisco-background/70'}`}>
                          {s}
                        </span>
                        {i < arr.length - 1 && <span className="w-6 md:w-10 h-px bg-basilisco-muted/50 relative" aria-hidden="true"><span className="absolute -right-0 -top-[3px] text-basilisco-muted/70 text-[10px]">▸</span></span>}
                      </React.Fragment>
                    ))}
                  </div>
                  <p className="font-mono text-caption text-basilisco-muted mt-4 mb-0">
                    gates <span className="text-basilisco-primary">gate_hir()</span> · <span className="text-basilisco-primary">gate_mir()</span> — verificación antes de ejecutar · VM con límites de paso/profundidad y optimizador básico
                  </p>
                  <div className="grid md:grid-cols-3 gap-px bg-basilisco-border border border-basilisco-border mt-8">
                    {[
                      { tag: 'Ruta A · por defecto', name: 'VM (MIR)', detail: 'Motor preferido', cls: 'text-basilisco-primary border-basilisco-primary/50' },
                      { tag: 'Ruta B · fallback', name: 'Tree-Walk', detail: '--motor=arbol', cls: 'text-basilisco-champagne border-basilisco-border' },
                      { tag: 'Ruta C · experimental', name: 'Nativo / WASM', detail: 'Rechazan FFI — BAS-7124', cls: 'text-warning border-amber-500/40' },
                    ].map((r) => (
                      <div key={r.name} className="bg-basilisco-background/80 p-5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-basilisco-muted">{r.tag}</span>
                        <div className={`mt-2 inline-block border border-dashed px-3 py-1 font-mono text-body-sm font-semibold ${r.cls}`}>{r.name}</div>
                        <p className="text-body-sm text-basilisco-muted mt-2 mb-0">{r.detail}</p>
                      </div>
                    ))}
                  </div>
                  <Link to="/language/execution/" className="inline-flex items-center gap-2 mt-8 link text-body-sm">
                    Leer la arquitectura completa <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ——— ÍNDICE DE RUTAS ——— */}
          <section>
            <div className="container py-16 md:py-24">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">Índice</p>
                <h2 className="font-editorial text-display-sm text-basilisco-champagne mt-3 mb-10">Tres formas de entrar</h2>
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
                      Escribe tu primer <span className="font-mono italic text-basilisco-primary not-italic">.bsk</span> hoy.
                    </h3>
                    <p className="text-body text-basilisco-muted mt-4 max-w-xl mb-0">
                      El Playground ejecuta tu código de verdad con el CLI BASILISCO mediante el servicio
                      <code className="text-basilisco-primary"> bsk-exec</code>.
                      También puedes copiar, guardar como <code className="text-basilisco-primary">ejemplo.bsk</code> y
                      ejecutarlo con <code className="text-basilisco-primary">basilisco run ejemplo.bsk</code>.
                    </p>
                  </div>
                  <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
                    <Link className="btn-primary" to="/playground">Abrir el Playground</Link>
                    <Link className="btn-secondary" to="/examples">Ver ejemplos</Link>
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
