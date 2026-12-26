import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import CodeWindow from '../components/basilisco/CodeWindow';
import StatusBadge from '../components/basilisco/StatusBadge';
import { PROJECT, type CapabilityState } from '../data/project';

interface Example { title: string; code: string; output: string; state: CapabilityState; note: string }

const EXAMPLES: Example[] = [
  {
    title: 'Promedio de notas',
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
    output: '8', state: 'experimental', note: 'Ejemplo canónico de la web anterior. para cada es experimental.',
  },
  {
    title: 'Total de compra',
    code: `sea precio = 125
sea cantidad = 3
sea subtotal = precio * cantidad
sea envio = 40
sea total = subtotal + envio
mostrar total`,
    output: '415', state: 'estable', note: 'Perfil v0.4.',
  },
  {
    title: 'Semanas de ahorro',
    code: `sea ahorrado = 0
sea deposito = 25
sea semanas = 0
mientras ahorrado < 100 {
  ahorrado = ahorrado + deposito
  semanas = semanas + 1
}
mostrar semanas`,
    output: '4', state: 'estable', note: 'Perfil v0.4.',
  },
  {
    title: 'Saludo por hora',
    code: `funcion clasificar(hora) {
  si hora < 12 { retornar "buenos días" }
  sino si hora < 19 { retornar "buenas tardes" }
  sino { retornar "buenas noches" }
}
mostrar clasificar(8)`,
    output: 'buenos días', state: 'estable', note: 'Perfil v0.4.',
  },
  {
    title: 'Máximo con arreglo tipado',
    code: `var numeros: arreglo<entero, 5> = [3, 8, 2, 9, 5]
sea mayor_inicial = numeros[0]
mostrar mayor_inicial`,
    output: '3', state: 'experimental', note: 'arreglo<T, N> experimental; el recorrido completo usa para cada.',
  },
  {
    title: 'Factorial',
    code: `funcion factorial(n: entero) -> entero {
  si n <= 1 { retornar 1 }
  retornar n * factorial(n - 1)
}
mostrar factorial(6)`,
    output: '720', state: 'estable', note: 'Perfil v0.4.',
  },
  {
    title: 'Capturar un error',
    code: `intentar {
  error "fallo de ejemplo"
} rescatar e {
  mostrar "capturado: " + e.mensaje
}`,
    output: 'capturado: fallo de ejemplo', state: 'experimental', note: 'intentar/rescatar experimental en 0.8.x.',
  },
  {
    title: 'Archivos (ida y vuelta)',
    code: `var f = abrir("reporte.txt", "escribir")
escribir_linea(f, "Resumen semanal")
cerrar(f)
var g = abrir("reporte.txt", "leer")
mostrar leer_linea(g)
cerrar(g)`,
    output: 'Resumen semanal', state: 'experimental', note: 'E/S de archivos: extensión experimental del prototipo.',
  },
];

export default function Examples(): React.JSX.Element {
  return (
    <Layout
      title="Ejemplos BASILISCO"
      description={`Ejemplos reales y ejecutables de BASILISCO ${PROJECT.version}, con su estado (estable/experimental) y salida esperada verificada.`}>
      <main className="container py-10 md:py-14">
        <p className="text-caption uppercase tracking-[0.2em] text-basilisco-primary font-semibold">Ejemplos</p>
        <h1 className="font-editorial text-display-md text-basilisco-champagne mt-2 mb-3">Código real, salidas reales</h1>
        <p className="text-body-lg text-basilisco-muted max-w-3xl mb-10">
          Cada ejemplo se ejecuta con <code className="text-basilisco-primary">basilisco run archivo.bsk</code>.
          El distintivo indica si pertenece al perfil v0.4 aprobado (ADR-0015) o a la línea experimental 0.8.x.
          También disponibles en el <Link to="/playground" className="link">Playground</Link> (sin ejecución remota).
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
