import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useThemeConfig } from '@docusaurus/theme-common';
import { PROJECT } from '../../data/project';

interface FooterLinkItem {
  label: string;
  href?: string;
  to?: string;
}

interface FooterColumn {
  title: string;
  items: FooterLinkItem[];
}

interface FooterThemeConfig {
  footer?: {
    links?: FooterColumn[];
  };
  copyright?: string;
}

const EN_STRINGS = {
  alt: 'BASILISCO official emblem',
  tagline: '“A programming language in Spanish. Real engineering. Freedom to build.”',
  meta: `v0.4 profile guaranteed · 0.8.x line experimental · ${PROJECT.license}`,
  versionDoc: `documentation for version ${PROJECT.version}`,
  built: 'Built with Docusaurus · No backend · EN',
};

const ES_STRINGS = {
  alt: 'Emblema oficial de BASILISCO',
  tagline: '«Un lenguaje de programación en español. Ingeniería real. Libertad para construir.»',
  meta: `Perfil v0.4 garantizado · línea 0.8.x experimental · ${PROJECT.license}`,
  versionDoc: `documentación de la versión ${PROJECT.version}`,
  built: 'Construido con Docusaurus · Sin backend · ES',
};

const LABEL_EN: Record<string, string> = {
  'Documentación': 'Documentation',
  'Aprender': 'Learn',
  'Ecosistema': 'Ecosystem',
  'Comunidad': 'Community',
  'Introducción': 'Introduction',
  'Guía del lenguaje': 'Language guide',
  'Referencia de sintaxis': 'Syntax reference',
  'Biblioteca estándar': 'Standard library',
  'CLI y herramientas': 'CLI & tools',
  'Instalación': 'Installation',
  'Estado del proyecto': 'Project status',
  'Primeros pasos': 'Getting started',
  'Tutorial (cap. 1)': 'Tutorial (ch. 1)',
  'Ejemplos': 'Examples',
  'Playground': 'Playground',
  'CLI (basilisco/bsk)': 'CLI (basilisco/bsk)',
  'Extensión VS Code': 'VS Code extension',
  'LSP / DAP': 'LSP / DAP',
  'Gestor de paquetes': 'Package manager',
  'GitHub': 'GitHub',
  'Reportar problemas': 'Report issues',
  'Contribuir': 'Contribute',
  'Licencia Apache-2.0': 'Apache-2.0 license',
};

function tr(label: string, isEn: boolean): string {
  if (!isEn) return label;
  return LABEL_EN[label] ?? label;
}

export default function Footer(): React.JSX.Element {
  const { footer } = useThemeConfig() as unknown as FooterThemeConfig;
  const { i18n } = useDocusaurusContext();
  const isEn = i18n.currentLocale === 'en';
  const t = isEn ? EN_STRINGS : ES_STRINGS;
  const columns = footer?.links ?? [];
  const emblem = useBaseUrl('/img/emblema.webp');

  return (
    <footer className="border-t border-basilisco-border bg-basilisco-background overflow-hidden">
      <div className="container pt-14 pb-8">
        <div
          aria-hidden="true"
          className="font-editorial font-bold text-center leading-[0.85] select-none text-[clamp(3.2rem,11.5vw,10rem)] tracking-[-0.01em]"
          style={{ WebkitTextStroke: '1px color-mix(in srgb, var(--color-champagne) 34%, transparent)', color: 'transparent' }}>
          BASILISCO
        </div>

        <div className="grid md:grid-cols-12 gap-10 mt-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <img src={emblem} alt={t.alt} className="w-11 h-11 object-contain" loading="lazy" />
              <span className="font-mono font-bold tracking-[0.14em] text-basilisco-champagne">BASILISCO</span>
              <span className="version-badge">v{PROJECT.version}</span>
            </div>
            <p className="font-editorial italic text-basilisco-champagne/85 text-body mt-4 mb-0">
              {t.tagline}
            </p>
            <p className="font-mono text-caption text-basilisco-muted mt-4 mb-0">
              {t.meta}
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} className="md:col-span-2" aria-label={tr(col.title, isEn)}>
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-basilisco-muted font-semibold m-0 mb-4">
                {tr(col.title, isEn)}
              </h3>
              <ul className="space-y-2.5 p-0 m-0 list-none">
                {col.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-body-sm text-basilisco-champagne/75 hover:text-basilisco-primary transition-colors no-underline">
                        {tr(item.label, isEn)}
                      </a>
                    ) : (
                      <Link
                        to={item.to ?? '/'}
                        className="text-body-sm text-basilisco-champagne/75 hover:text-basilisco-primary transition-colors no-underline">
                        {tr(item.label, isEn)}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-basilisco-border mt-12 pt-6 font-mono text-caption text-basilisco-muted">
          <span>© {new Date().getFullYear()} BASILISCO — {t.versionDoc}</span>
          <span>{t.built}</span>
        </div>
      </div>
    </footer>
  );
}
