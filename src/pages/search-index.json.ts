import type { APIRoute } from 'astro';

// Genera el índice de búsqueda automáticamente desde las páginas Astro.
// No editar a mano: se deriva del contenido en src/pages.
const raw = import.meta.glob('/src/pages/**/*.astro', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const strip = (s: string) =>
  s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const hrefOf = (path: string) => {
  let p = path.replace('/src/pages', '').replace(/\.astro$/, '');
  if (p === '/index') return '/';
  if (p.endsWith('/index')) p = p.slice(0, -6);
  return p || '/';
};

const items = Object.entries(raw)
  .filter(([path]) => !path.endsWith('/search-index.json.ts'))
  .map(([path, src]) => {
    const titulo =
      src.match(/titulo="([^"]+)"/)?.[1] ??
      strip(src.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '') ??
      path;
    const descripcion = src.match(/descripcion="([^"]+)"/)?.[1] ?? '';
    const secciones = Array.from(src.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/g))
      .map((m) => strip(m[1]))
      .filter(Boolean)
      .join(' ');
    const parrafos = Array.from(src.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g))
      .map((m) => strip(m[1]))
      .filter(Boolean)
      .join(' ');
    const content = strip(`${descripcion} ${secciones} ${parrafos}`).slice(0, 320);
    return { title: titulo, href: hrefOf(path), content };
  })
  .sort((a, b) => a.href.localeCompare(b.href));

export const GET: APIRoute = () =>
  new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });