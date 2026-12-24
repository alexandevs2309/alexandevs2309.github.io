import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { ArrowRight, Home } from 'lucide-react';

export default function NotFound(): React.JSX.Element {
  const img = useBaseUrl('/img/mascota-404.webp');
  return (
    <Layout
      title="404 — Página no encontrada"
      description="La ruta solicitada no existe en BASILISCO. Vuelve al inicio o explora la documentación.">
      <main className="container py-14 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">
              Error 404 — ruta no encontrada
            </p>
            <h1 className="font-editorial text-display-md text-basilisco-champagne mt-4 mb-0 leading-[1.05]">
              Esta página no está en el <span className="font-mono text-basilisco-primary">.bsk</span>
            </h1>
            <p className="text-body-lg text-basilisco-muted mt-5 max-w-md">
              El enlace puede estar obsoleto o la ruta no existir nunca. BASILISCO prefiere
              decírtelo claro antes que inventarse un destino.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link className="btn-primary" to="/">
                <Home size={16} /> Volver al inicio
              </Link>
              <Link className="btn-secondary" to="/docs/intro">
                Ir a la documentación <ArrowRight size={16} />
              </Link>
            </div>
            <p className="font-mono text-caption text-basilisco-muted mt-8 mb-0">
              $ basilisco run pagina-que-buscas.bsk
              <br />
              <span className="text-red-400">Error: archivo no encontrado (código 1)</span>
            </p>
          </div>
          <figure className="blueprint-grid relative border border-basilisco-border bg-basilisco-surface/50 p-6 md:p-8 m-0">
            <span className="corner-plus" aria-hidden="true">+</span>
            <span className="corner-plus corner-plus--tr" aria-hidden="true">+</span>
            <span className="corner-plus corner-plus--bl" aria-hidden="true">+</span>
            <span className="corner-plus corner-plus--br" aria-hidden="true">+</span>
            <img
              src={img}
              alt="La mascota de BASILISCO junto a un letrero de error 404"
              className="w-full h-auto object-contain max-h-[420px]"
              loading="eager"
            />
            <figcaption className="font-mono text-caption text-basilisco-muted text-center mt-4 mb-0">
              FIG. 404 — ruta no encontrada en el servidor
            </figcaption>
          </figure>
        </div>
      </main>
    </Layout>
  );
}
