import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { Bug, Code2, ExternalLink, FileText, GitBranch, Scale } from 'lucide-react';
import { PROJECT } from '../data/project';

const CHANNELS = [
  {
    icon: GitBranch,
    title: 'Repositorio GitHub',
    text: 'Código fuente del lenguaje (implementación Rust en prototipo/), documentación del proyecto y releases.',
    href: PROJECT.repoUrl,
    cta: 'github.com/alexandevs2309/nexo',
  },
  {
    icon: Bug,
    title: 'Reportar problemas',
    text: 'Abre un issue con versión (basilisco --version), salida de basilisco doctor y un ejemplo mínimo .bsk reproducible.',
    href: 'https://github.com/alexandevs2309/nexo/issues',
    cta: 'Crear un issue',
  },
  {
    icon: Code2,
    title: 'Contribuir',
    text: 'Fork, rama y pull request contra main. La gobernanza del repo (AGENTS.md) define reglas estrictas: sin ramas paralelas por defecto y cambios acotados por fase.',
    href: PROJECT.repoUrl + '/tree/main',
    cta: 'Ver el repositorio',
  },
  {
    icon: FileText,
    title: 'Proponer funcionalidades',
    text: 'Las propuestas se discuten como issues. Recuerda: el desarrollo avanza por fases aprobadas (00–15 cerradas; 16 no iniciada).',
    href: 'https://github.com/alexandevs2309/nexo/issues',
    cta: 'Proponer en issues',
  },
  {
    icon: Scale,
    title: 'Licencia',
    text: 'Apache License 2.0. Puedes usar, modificar y redistribuir BASILISCO con las condiciones de atribución de la licencia.',
    href: PROJECT.repoUrl + '/blob/main/LICENSE',
    cta: 'Leer la LICENSE',
  },
];

export default function Community(): React.JSX.Element {
  const mascot = useBaseUrl('/img/mascota.webp');
  return (
    <Layout
      title="Comunidad BASILISCO"
      description="Canales reales de la comunidad BASILISCO: repositorio GitHub, issues, contribuciones y licencia Apache-2.0. Sin canales inventados.">
      <main className="container py-10 md:py-14">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">Comunidad</p>
            <h1 className="font-editorial text-display-md text-basilisco-champagne mt-3 mb-4">Participa sin intermediarios inventados</h1>
            <p className="text-body-lg text-basilisco-muted max-w-2xl mb-0">
              BASILISCO es un proyecto independiente. Su comunidad vive en GitHub: no hay Discord, foro ni
              canal oficial adicional anunciado oficialmente, y esta web no inventa ninguno.
            </p>
          </div>
          <figure className="lg:col-span-4 m-0 justify-self-start lg:justify-self-end">
            <div className="relative border border-basilisco-border bg-basilisco-surface/50 p-4 w-44 md:w-52">
              <span className="corner-plus" aria-hidden="true">+</span>
              <span className="corner-plus corner-plus--br" aria-hidden="true">+</span>
              <img src={mascot} alt="Mascota de BASILISCO" className="w-full h-auto object-contain" loading="lazy" />
            </div>
            <figcaption className="font-mono text-caption text-basilisco-muted mt-2">FIG. 01 — la mascota, de guardia</figcaption>
          </figure>
        </div>

        <div className="border-t border-basilisco-border">
          {CHANNELS.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-5 py-7 border-b border-basilisco-border no-underline -mx-2 px-2 hover:bg-basilisco-surface transition-colors">
              <span className="border border-basilisco-border bg-basilisco-background p-3 shrink-0 group-hover:border-basilisco-primary/60 transition-colors">
                <c.icon size={20} className="text-basilisco-primary" aria-hidden="true" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-editorial text-heading-md text-basilisco-champagne group-hover:text-basilisco-primary transition-colors">
                  {c.title}
                </span>
                <span className="block text-body-sm text-basilisco-muted mt-1.5 max-w-2xl">{c.text}</span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-caption text-basilisco-muted group-hover:text-basilisco-primary transition-colors shrink-0 pt-2">
                {c.cta} <ExternalLink size={13} />
              </span>
            </a>
          ))}
          <div className="flex items-start gap-5 py-7 -mx-2 px-2">
            <span className="border border-basilisco-border bg-basilisco-background p-3 shrink-0">
              <FileText size={20} className="text-basilisco-muted" aria-hidden="true" />
            </span>
            <div className="flex-1 min-w-0">
              <h2 className="font-editorial text-heading-md text-basilisco-champagne m-0">Código de conducta</h2>
              <p className="text-body-sm text-basilisco-muted mt-1.5 mb-0 max-w-2xl">
                No se ha localizado un CODE_OF_CONDUCT.md en el repositorio público a fecha de esta web.
                Aplica el criterio estándar de respeto y buena fe en issues y pull requests; si el
                proyecto publica un código de conducta, esta página lo enlazará.
              </p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
