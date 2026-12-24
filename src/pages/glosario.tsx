import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

// Portado de la colección `glosario` de la web anterior (src/content/glosario).
const TERMINOS = [
  {
    termino: 'FFI (Foreign Function Interface)',
    categoria: 'ecosistema',
    resumen: 'Mecanismo experimental para interoperar con bibliotecas compartidas C desde BASILISCO.',
    cuerpo: 'La FFI permite cargar bibliotecas y llamar funciones mediante el ABI C, con limitaciones documentadas (sin callbacks, structs ni varargs).',
  },
  {
    termino: 'Perfil de conformidad',
    categoria: 'proyecto',
    resumen: 'Subconjunto definido y aprobado del lenguaje (v0.4) que especifica garantías y comportamiento esperado.',
    cuerpo: 'El perfil de conformidad delimita qué características se consideran garantizadas frente a extensiones experimentales del prototipo.',
  },
  {
    termino: 'Perfil v0.4',
    categoria: 'proyecto',
    resumen: 'Subconjunto aprobado y acotado de BASILISCO que define garantías base del lenguaje.',
    cuerpo: 'Incluye expresiones, variables y ámbitos, funciones declaradas, si/sino, mientras, tipos base, colecciones básicas, errores con ubicación y CLI documentada.',
  },
  {
    termino: 'Prototipo',
    categoria: 'proyecto',
    resumen: 'Estado de evolución del lenguaje y herramientas (línea 0.x, actual 0.8.1) donde algunas capacidades siguen siendo experimentales o con certificación limitada.',
    cuerpo: 'Un prototipo incluye funcionalidades en desarrollo o experimentales y no debe asumirse como API estable completa.',
  },
  {
    termino: 'Runtime (ejecución)',
    categoria: 'arquitectura',
    resumen: 'Entorno de ejecución que interpreta o ejecuta programas BASILISCO y gestiona errores y salida.',
    cuerpo: 'El runtime es responsable de la ejecución del programa. Detalles internos de implementación pueden no estar documentados públicamente.',
  },
] as const;

export default function Glosario(): React.JSX.Element {
  return (
    <Layout
      title="Glosario BASILISCO"
      description="Términos clave del proyecto BASILISCO: FFI, perfil de conformidad v0.4, prototipo y runtime.">
      <main className="container py-10 md:py-14">
        <p className="text-caption uppercase tracking-[0.2em] text-basilisco-primary font-semibold">Glosario</p>
        <h1 className="font-editorial text-display-md text-basilisco-champagne mt-2 mb-3">Términos del proyecto</h1>
        <p className="text-body-lg text-basilisco-muted max-w-3xl">
          Las definiciones que la documentación usa una y otra vez, reunidas en un solo sitio.
          Si un término no está aquí, pásate por la <Link to="/docs/intro" className="link">documentación</Link>.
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
