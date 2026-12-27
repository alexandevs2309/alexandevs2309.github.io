#!/usr/bin/env node
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BUILD = resolve('build');
const ORIGIN = 'https://basilisco.lat';
const FILE_EXT = /\.[a-z0-9]+$/i;

function withSlash(url) {
  if (!url.startsWith(ORIGIN + '/')) return url;
  const [base, hash = ''] = url.split('#');
  if (base.endsWith('/') || FILE_EXT.test(base)) return url;
  return `${base}/${hash ? '#' + hash : ''}`;
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (name.endsWith('.html')) yield p;
  }
}

let htmlFiles = 0, canonicals = 0, alternates = 0;
for (const file of walk(BUILD)) {
  const before = readFileSync(file, 'utf8');
  const after = before.replace(
    /(<link\b[^>]*\brel="(?:canonical|alternate)"[^>]*\bhref=")(https:\/\/basilisco\.lat\/[^"]*)(")/g,
    (match, start, href, end) => {
      const fixed = withSlash(href);
      if (fixed !== href) {
        if (match.includes('rel="canonical"')) canonicals++; else alternates++;
      }
      return start + fixed + end;
    },
  );
  if (after !== before) { writeFileSync(file, after, 'utf8'); htmlFiles++; }
}

const sitemapPath = join(BUILD, 'sitemap.xml');
const sitemapBefore = readFileSync(sitemapPath, 'utf8');
let sitemapUrls = 0;
const sitemapAfter = sitemapBefore.replace(
  /<loc>(https:\/\/basilisco\.lat\/[^<]*)<\/loc>/g,
  (_match, loc) => {
    const fixed = withSlash(loc);
    if (fixed !== loc) sitemapUrls++;
    return `<loc>${fixed}</loc>`;
  },
);
if (sitemapAfter !== sitemapBefore) writeFileSync(sitemapPath, sitemapAfter, 'utf8');
console.log(`SEO slashes: ${htmlFiles} HTML, ${canonicals} canonical, ${alternates} hreflang, ${sitemapUrls} sitemap URLs ajustadas`);
