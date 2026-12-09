import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://alexandevs2309.github.io',
  redirects: {
    '/roadmap': '/estado',
    '/novedades': '/estado',
    '/en/roadmap': '/en/estado',
    '/en/novedades': '/en/estado',
  },
});
