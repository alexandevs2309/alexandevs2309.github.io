import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import CodeWindow from '@site/src/components/basilisco/CodeWindow';
import StatusBadge from '@site/src/components/basilisco/StatusBadge';
import { PROJECT, type CapabilityState } from '@site/src/data/project.en';

interface Example { title: string; code: string; output: string; state: CapabilityState; note: string }

const EXAMPLES: Example[] = [
  {
    title: 'Grade average',
    code: `funcion promedio(notas) {
  sea suma = 0
  sea cuenta = 0
  para cada n en notas {
    suma = suma + n
    cuenta = cuenta + 1
  }
  retornar suma / cuenta
}
mostrar promedio([8, 6, 10, 8])`,
    output: '8', state: 'experimental', note: 'Canonical example from the previous website. para cada is experimental.',
  },
  {
    title: 'Purchase total',
    code: `sea precio = 125
sea cantidad = 3
sea subtotal = precio * cantidad
sea envio = 40
sea total = subtotal + envio
mostrar total`,
    output: '415', state: 'estable', note: 'v0.4 profile.',
  },
  {
    title: 'Weeks of saving',
    code: `sea ahorrado = 0
sea deposito = 25
sea semanas = 0
mientras ahorrado < 100 {
  ahorrado = ahorrado + deposito
  semanas = semanas + 1
}
mostrar semanas`,
    output: '4', state: 'estable', note: 'v0.4 profile.',
  },
  {
    title: 'Greeting by hour',
    code: `funcion clasificar(hora) {
  si hora < 12 { retornar "buenos días" }
  sino si hora < 19 { retornar "buenas tardes" }
  sino { retornar "buenas noches" }
}
mostrar clasificar(8)`,
    output: 'buenos días', state: 'estable', note: 'v0.4 profile.',
  },
  {
    title: 'Maximum with typed array',
    code: `var numeros: arreglo<entero, 5> = [3, 8, 2, 9, 5]
sea mayor_inicial = numeros[0]
mostrar mayor_inicial`,
    output: '3', state: 'experimental', note: 'arreglo<T, N> is experimental; a full traversal uses para cada.',
  },
  {
    title: 'Factorial',
    code: `funcion factorial(n: entero) -> entero {
  si n <= 1 { retornar 1 }
  retornar n * factorial(n - 1)
}
mostrar factorial(6)`,
    output: '720', state: 'estable', note: 'v0.4 profile.',
  },
  {
    title: 'Catch an error',
    code: `intentar {
  error "fallo de ejemplo"
} rescatar e {
  mostrar "capturado: " + e.mensaje
}`,
    output: 'capturado: fallo de ejemplo', state: 'experimental', note: 'intentar/rescatar is experimental in 0.8.x.',
  },
  {
    title: 'Files (round trip)',
    code: `var f = abrir("reporte.txt", "escribir")
escribir_linea(f, "Resumen semanal")
cerrar(f)
var g = abrir("reporte.txt", "leer")
mostrar leer_linea(g)
cerrar(g)`,
    output: 'Resumen semanal', state: 'experimental', note: 'File I/O: experimental extension of the prototype.',
  },
];

export default function Examples(): React.JSX.Element {
  return (
    <Layout
      title="BASILISCO Examples"
      description={`Real, runnable BASILISCO ${PROJECT.version} examples, with their status (stable/experimental) and verified expected output.`}>
      <main className="container py-10 md:py-14">
        <p className="text-caption uppercase tracking-[0.2em] text-basilisco-primary font-semibold">Examples</p>
        <h1 className="font-editorial text-display-md text-basilisco-champagne mt-2 mb-3">Real code, real outputs</h1>
        <p className="text-body-lg text-basilisco-muted max-w-3xl mb-10">
          Each example runs with <code className="text-basilisco-primary">basilisco run archivo.bsk</code>.
          The badge indicates whether it belongs to the guaranteed v0.4 profile or to the experimental 0.8.x line.
          Also available in the <Link to="/playground" className="link">Playground</Link> (no remote execution).
        </p>
        <div className="border-t border-basilisco-border">
          {EXAMPLES.map((ex, i) => (
            <article key={ex.title} className="flex gap-5 md:gap-10 py-10 border-b border-basilisco-border">
              <span className="font-editorial text-4xl md:text-5xl text-basilisco-primary leading-none shrink-0 w-14 md:w-20">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex-1 min-w-0 max-w-3xl">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h2 className="font-editorial text-heading-lg text-basilisco-champagne m-0">{ex.title}</h2>
                  <StatusBadge state={ex.state} />
                </div>
                <CodeWindow code={ex.code} title={`${ex.title.toLowerCase().replaceAll(' ', '_')}.bsk`} output={ex.output} />
                <p className="text-caption text-basilisco-muted mt-3 mb-0">{ex.note}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </Layout>
  );
}
