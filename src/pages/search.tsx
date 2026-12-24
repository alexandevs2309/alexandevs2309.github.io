import React, { useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { Search } from 'lucide-react';
import { SEARCH_INDEX } from '../data/searchIndex';

const SECTION_LABELS: Record<string, string> = {
  docs: 'Documentación',
  learn: 'Aprender',
  language: 'Lenguaje',
  ecosystem: 'Ecosistema',
  sitio: 'Sitio',
};

function normalize(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export default function SearchPage(): React.JSX.Element {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return [];
    const terms = q.split(/\s+/);
    return SEARCH_INDEX
      .map((e) => {
        const hay = normalize(`${e.title} ${e.desc} ${e.url}`);
        const score = terms.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
        return { e, score };
      })
      .filter((r) => r.score === terms.length)
      .sort((a, b) => b.score - a.score || a.e.title.localeCompare(b.e.title))
      .slice(0, 30)
      .map((r) => r.e);
  }, [query]);

  return (
    <Layout
      title="Buscar en BASILISCO"
      description="Busca en la documentación, el itinerario de aprendizaje y el lenguaje BASILISCO (índice local generado en tiempo de construcción).">
      <main className="container py-10 md:py-14 max-w-3xl">
        <p className="text-caption uppercase tracking-[0.2em] text-basilisco-primary font-semibold">Buscar</p>
        <h1 className="font-editorial text-display-md text-basilisco-champagne mt-2 mb-6">Buscar en BASILISCO</h1>
        <label className="flex items-center gap-3 rounded-xl border border-basilisco-border bg-basilisco-surface px-4 py-3 focus-within:border-basilisco-primary/60 transition-colors">
          <Search size={20} className="text-basilisco-primary shrink-0" aria-hidden="true" />
          <span className="sr-only">Término de búsqueda</span>
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="p. ej. concurrencia, instalación, FFI, while…"
            className="w-full bg-transparent outline-none text-basilisco-champagne placeholder:text-basilisco-muted/60"
          />
        </label>
        <p className="text-caption text-basilisco-muted mt-2">
          Índice local ({SEARCH_INDEX.length} páginas) generado en tiempo de construcción. Sin telemetría ni
          servicios externos: la búsqueda ocurre en tu navegador.
        </p>

        {query.trim() && results.length === 0 && (
          <div className="border border-basilisco-border mt-8 py-8 px-4 text-center">
            <p className="text-basilisco-champagne font-medium m-0">Sin resultados para «{query}»</p>
            <p className="text-body-sm text-basilisco-muted mt-2 mb-0">
              Prueba con un término más corto o revisa la{' '}
              <Link to="/docs/intro" className="link">introducción</Link> y el{' '}
              <Link to="/docs/syntax-reference/" className="link">índice de referencia</Link>.
            </p>
          </div>
        )}

        <ul className="mt-6 space-y-3 p-0 list-none">
          {results.map((r) => (
            <li key={r.url + r.title}>
              <Link to={r.url} className="block border-b border-basilisco-border py-5 -mx-2 px-2 no-underline group hover:bg-basilisco-surface transition-colors">
                <span className="text-caption uppercase tracking-wider text-basilisco-primary font-semibold">
                  {SECTION_LABELS[r.section] ?? r.section}
                </span>
                <span className="block font-editorial text-heading-md text-basilisco-champagne group-hover:text-basilisco-primary transition-colors mt-1">
                  {r.title}
                </span>
                {r.desc && <span className="block text-body-sm text-basilisco-muted mt-1">{r.desc}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
