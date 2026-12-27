import type { PrismTheme } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

/**
 * Tema Prism propio BASILISCO — sustituye los temas por defecto (github/dracula),
 * que delatan la plantilla. Paleta: fondo obsidiana, keywords esmeralda,
 * texto champagne, cadenas doradas apagadas, números celeste técnico.
 */
const basiliscoPrismDark: PrismTheme = {
  plain: { color: '#E9E2D1', backgroundColor: '#0C120F' },
  styles: [
    { types: ['comment', 'prolog', 'cdata'], style: { color: '#8A9A92', fontStyle: 'italic' } },
    { types: ['keyword', 'important', 'atrule', 'rule'], style: { color: '#00B889' } },
    { types: ['string', 'char', 'attr-value', 'template-string'], style: { color: '#D9B36A' } },
    { types: ['number', 'boolean', 'constant'], style: { color: '#7DD3FC' } },
    { types: ['function', 'function-variable'], style: { color: '#F2EAD8' } },
    { types: ['operator', 'arrow', 'combinator'], style: { color: '#9AA69F' } },
    { types: ['punctuation'], style: { color: '#77867E' } },
    { types: ['class-name', 'maybe-class-name', 'known-class-name'], style: { color: '#E9E2D1', fontWeight: 'bold' } },
    { types: ['builtin', 'tag'], style: { color: '#14C997' } },
    { types: ['property', 'parameter', 'attr-name', 'variable'], style: { color: '#C9D4CE' } },
    { types: ['regex'], style: { color: '#E8C97A' } },
  ],
};

const basiliscoPrismLight: PrismTheme = {
  plain: { color: '#24332C', backgroundColor: '#EEF3F0' },
  styles: [
    { types: ['comment', 'prolog', 'cdata'], style: { color: '#5F7268', fontStyle: 'italic' } },
    { types: ['keyword', 'important', 'atrule', 'rule'], style: { color: '#007858', fontWeight: 'bold' } },
    { types: ['string', 'char', 'attr-value', 'template-string'], style: { color: '#7A5A14' } },
    { types: ['number', 'boolean', 'constant'], style: { color: '#0369A1' } },
    { types: ['function', 'function-variable'], style: { color: '#24332C' } },
    { types: ['operator', 'arrow', 'combinator'], style: { color: '#5F7268' } },
    { types: ['punctuation'], style: { color: '#6B7F74' } },
    { types: ['class-name', 'maybe-class-name', 'known-class-name'], style: { color: '#24332C', fontWeight: 'bold' } },
    { types: ['builtin', 'tag'], style: { color: '#00684C' } },
    { types: ['property', 'parameter', 'attr-name', 'variable'], style: { color: '#3D4A45' } },
    { types: ['regex'], style: { color: '#7A5A14' } },
  ],
};

const config: Config = {
  title: 'BASILISCO',
  tagline: 'Un lenguaje de programación en español. Ingeniería real. Libertad para construir.',
  favicon: 'img/favicon-32.png',

  future: {
    v4: true,
    faster: {
      rspackBundler: false,
      rspackPersistentCache: false,
      swcJsLoader: false,
      swcJsMinimizer: false,
      swcHtmlMinimizer: false,
      lightningCssMinimizer: false,
    },
  },

  url: 'https://basilisco.lat',
  baseUrl: '/',

  organizationName: 'alexandevs2309',
  projectName: 'basilisco-web',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    localeConfigs: {
      es: {
        label: 'Español',
        direction: 'ltr',
        htmlLang: 'es-ES',
      },
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en-US',
      },
    },
  },

  // URL del API de ejecución del Playground (playground-server/), definida en
  // compilación. Se puede sobreescribir con PUBLIC_PLAYGROUND_API en el entorno de build.
  customFields: {
    playgroundApi: process.env.PUBLIC_PLAYGROUND_API ?? 'https://playground.basilisco.lat',
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/alexandevs2309/alexandevs2309.github.io/tree/main/',
          routeBasePath: 'docs',
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
          lastVersion: '0.8.2',
          versions: {
            '0.8.2': { label: '0.8.2 (actual)', path: '/' },
            current: { label: 'Next', path: 'next' },
          },
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.8,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    metadata: [
      { name: 'description', content: 'BASILISCO - Un lenguaje de programación en español con VM/Tree-Walk, tipos estáticos, módulos, concurrencia, FFI y tooling propio. Construido en Rust.' },
      { name: 'keywords', content: 'BASILISCO, lenguaje de programación, español, Rust, VM, intérprete, programación, desarrollo de software, open source' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'BASILISCO' },
      { property: 'og:title', content: 'BASILISCO - Lenguaje de programación en español' },
      { property: 'og:description', content: 'Un lenguaje de programación en español. Ingeniería real. Libertad para construir.' },
      { property: 'og:image', content: 'https://basilisco.lat/img/og-basilisco.png' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'BASILISCO - Lenguaje de programación en español' },
      { name: 'twitter:description', content: 'Un lenguaje de programación en español. Ingeniería real. Libertad para construir.' },
      { name: 'twitter:image', content: 'https://basilisco.lat/img/og-basilisco.png' },
    ],
    colorMode: {
      defaultMode: 'dark',
      // Sin interruptor por defecto: hay un único toggle binario propio en la navbar.
      disableSwitch: true,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'BASILISCO',
      logo: {
        alt: 'BASILISCO — emblema oficial',
        src: 'img/emblema.webp',
        srcDark: 'img/emblema.webp',
        width: 38,
        height: 38,
      },
      hideOnScroll: false,
      style: 'dark',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentación',
        },
        {
          to: '/learn/intro',
          label: 'Aprender',
          position: 'left',
        },
        {
          to: '/ecosystem/',
          label: 'Ecosistema',
          position: 'left',
        },
        {
          to: '/playground',
          label: 'Playground',
          position: 'left',
        },
        {
          to: '/install',
          label: 'Descargar',
          position: 'left',
        },
        {
          type: 'custom-searchPill',
          position: 'right',
        } as never,
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          type: 'custom-themeToggle',
          position: 'right',
        } as never,
        {
          type: 'html',
          position: 'right',
          value: '<a href="https://github.com/alexandevs2309/nexo" class="navbar-github" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg></a>',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentación',
          items: [
            { label: 'Introducción', to: '/docs/intro' },
            { label: 'Guía del lenguaje', to: '/docs/language-guide/' },
            { label: 'Referencia de sintaxis', to: '/docs/syntax-reference/' },
            { label: 'Biblioteca estándar', to: '/docs/standard-library/' },
            { label: 'CLI y herramientas', to: '/docs/cli-tools/' },
            { label: 'Instalación', to: '/install' },
            { label: 'Estado del proyecto', to: '/status' },
          ],
        },
        {
          title: 'Aprender',
          items: [
            { label: 'Primeros pasos', to: '/learn/intro' },
            { label: 'Tutorial (cap. 1)', to: '/learn/introduccion/' },
            { label: 'Ejemplos', to: '/examples' },
            { label: 'Playground', to: '/playground' },
          ],
        },
        {
          title: 'Ecosistema',
          items: [
            { label: 'CLI (basilisco/bsk)', to: '/ecosystem/cli/' },
            { label: 'Extensión VS Code', to: '/ecosystem/vscode/' },
            { label: 'LSP / DAP', to: '/ecosystem/lsp/' },
            { label: 'Gestor de paquetes', to: '/ecosystem/package-manager/' },
          ],
        },
        {
          title: 'Comunidad',
          items: [
            { label: 'GitHub', href: 'https://github.com/alexandevs2309/nexo' },
            { label: 'Reportar problemas', href: 'https://github.com/alexandevs2309/nexo/issues' },
            { label: 'Contribuir', href: 'https://github.com/alexandevs2309/nexo/blob/main/CONTRIBUTING.md' },
            { label: 'Licencia Apache-2.0', href: 'https://github.com/alexandevs2309/nexo/blob/main/LICENSE' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} BASILISCO. Construido con Docusaurus.`,
    },
    prism: {
      theme: basiliscoPrismLight,
      darkTheme: basiliscoPrismDark,
      additionalLanguages: ['rust', 'toml', 'bash', 'json', 'yaml'],
      magicComments: [
        {
          className: 'theme-code-block-highlighted-line',
          line: 'highlight-next-line',
          block: { start: 'highlight-start', end: 'highlight-end' },
        },
      ],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  } satisfies Preset.ThemeConfig,

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'learn',
        path: 'learn',
        routeBasePath: 'learn',
        sidebarPath: './sidebarsLearn.ts',
        editUrl: 'https://github.com/alexandevs2309/alexandevs2309.github.io/tree/main/',
        showLastUpdateAuthor: false,
        showLastUpdateTime: false,
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'language',
        path: 'language',
        routeBasePath: 'language',
        sidebarPath: './sidebarsLanguage.ts',
        editUrl: 'https://github.com/alexandevs2309/alexandevs2309.github.io/tree/main/',
        showLastUpdateAuthor: false,
        showLastUpdateTime: false,
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'ecosystem',
        path: 'ecosystem',
        routeBasePath: 'ecosystem',
        sidebarPath: './sidebarsEcosystem.ts',
        editUrl: 'https://github.com/alexandevs2309/alexandevs2309.github.io/tree/main/',
        showLastUpdateAuthor: false,
        showLastUpdateTime: false,
      },
    ],
  ],

  scripts: [],

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        href: '/favicon.ico',
        sizes: 'any',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/png',
        href: '/img/favicon-192.png',
        sizes: '192x192',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        href: '/img/emblema-180.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#090D0B',
        media: '(prefers-color-scheme: dark)',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#F5F8F6',
        media: '(prefers-color-scheme: light)',
      },
    },
  ],
};

export default config;