import type { APIRoute } from 'astro';

// Deriva las rutas canónicas directamente de los archivos de páginas para que
// el sitemap nunca quede desincronizado al añadir, mover o eliminar páginas.
const paginas = import.meta.glob<string>('/src/pages/**/*.astro');

function rutaDesdeModulo(clave: string): string {
  // '/src/pages/index.astro' -> '/'
  // '/src/pages/docs/index.astro' -> '/docs/'
  // '/src/pages/lenguaje.astro' -> '/lenguaje/'
  const sinPrefijo = clave.replace('/src/pages/', '');
  const sinExtension = sinPrefijo.replace(/\.astro$/, '');
  if (sinExtension === 'index') return '/';
  if (sinExtension.endsWith('/index')) {
    return `/${sinExtension.slice(0, -'index'.length)}`;
  }
  return `/${sinExtension}/`;
}

const rutas = Object.keys(paginas)
  .map(rutaDesdeModulo)
  .sort((a, b) => a.localeCompare(b, 'es'));

export const GET: APIRoute = ({ site }) => {
  const base = site?.toString().replace(/\/$/, '') || 'https://alexandevs2309.github.io';
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rutas.map((r) => `  <url><loc>${base}${r}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};