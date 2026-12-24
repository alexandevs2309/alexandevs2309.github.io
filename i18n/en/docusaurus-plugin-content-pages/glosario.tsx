import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

// Ported from the `glosario` collection of the previous website (src/content/glosario).
const TERMINOS = [
  {
    termino: 'FFI (Foreign Function Interface)',
    categoria: 'ecosystem',
    resumen: 'Experimental mechanism to interoperate with C shared libraries from BASILISCO.',
    cuerpo: 'FFI allows loading libraries and calling functions through the C ABI, with documented limitations (no callbacks, structs, or varargs).',
  },
  {
    termino: 'Conformance profile',
    categoria: 'project',
    resumen: 'Defined and approved subset of the language (v0.4) that specifies guarantees and expected behavior.',
    cuerpo: 'The conformance profile defines which features are considered guaranteed versus experimental extensions of the prototype.',
  },
  {
    termino: 'v0.4 profile',
    categoria: 'project',
    resumen: 'Approved and bounded subset of BASILISCO that defines the language\'s baseline guarantees.',
    cuerpo: 'It includes expressions, variables and scopes, declared functions, si/sino, mientras, base types, basic collections, errors with location, and a documented CLI.',
  },
  {
    termino: 'Prototype',
    categoria: 'project',
    resumen: 'Evolution stage of the language and tools (0.x line, currently 0.8.1) where some capabilities are still experimental or have limited certification.',
    cuerpo: 'A prototype includes features under development or experimental ones and should not be assumed to be a fully stable API.',
  },
  {
    termino: 'Runtime (execution)',
    categoria: 'architecture',
    resumen: 'Execution environment that interprets or runs BASILISCO programs and manages errors and output.',
    cuerpo: 'The runtime is responsible for running the program. Internal implementation details may not be publicly documented.',
  },
] as const;

export default function Glosario(): React.JSX.Element {
  return (
    <Layout
      title="BASILISCO Glossary"
      description="Key terms of the BASILISCO project: FFI, v0.4 conformance profile, prototype, and runtime.">
      <main className="container py-10 md:py-14">
        <p className="text-caption uppercase tracking-[0.2em] text-basilisco-primary font-semibold">Glossary</p>
        <h1 className="font-editorial text-display-md text-basilisco-champagne mt-2 mb-3">Project terms</h1>
        <p className="text-body-lg text-basilisco-muted max-w-3xl">
          The definitions the documentation uses again and again, gathered in one place.
          If a term is not here, head over to the <Link to="/docs/intro" className="link">documentation</Link>.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {TERMINOS.map((t) => (
            <article key={t.termino} className="card">
              <div className="flex items-center justify-between gap-3 mb-3">
                <h2 className="font-editorial text-heading-md text-basilisco-champagne m-0">{t.termino}</h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-basilisco-primary border border-basilisco-primary/40 bg-basilisco-primary/10 px-2 py-1 shrink-0">
                  {t.categoria}
                </span>
              </div>
              <p className="text-body-sm text-basilisco-champagne/90 m-0 mb-2">{t.resumen}</p>
              <p className="text-body-sm text-basilisco-muted m-0">{t.cuerpo}</p>
            </article>
          ))}
        </div>
      </main>
    </Layout>
  );
}
