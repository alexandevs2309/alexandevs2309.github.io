#!/usr/bin/env python3
"""Regenera src/data/searchIndex.ts desde el frontmatter de los .md.

Ejecutar tras añadir/renombrar páginas:  python3 scripts/gen_search.py
Los prefijos numéricos de carpeta (01-introduccion) se eliminan de la URL,
igual que hace Docusaurus con los slugs por defecto.
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
entries = []


def scan(base: str, route_prefix: str) -> None:
    for p in sorted((ROOT / base).rglob('*.md')):
        text = p.read_text(encoding='utf-8')
        m = re.search(r"^title:\s*'?(.*?)'?\s*$", text, re.M)
        d = re.search(r"^description:\s*'?(.*?)'?\s*$", text, re.M)
        title = (m.group(1) if m else p.stem).strip("'")
        desc = (d.group(1) if d else '').strip("'")
        rel = p.relative_to(ROOT / base).with_suffix('')
        parts = [re.sub(r'^\d+-', '', x) for x in rel.parts if x != 'index']
        route = '/' + route_prefix + ('/' + '/'.join(parts) if parts else '')
        entries.append({'title': title, 'url': route, 'desc': desc, 'section': route_prefix})


for base, prefix in [('docs', 'docs'), ('learn', 'learn'), ('language', 'language'), ('ecosystem', 'ecosystem')]:
    scan(base, prefix)

for title, url in [('Inicio', '/'), ('Playground', '/playground'), ('Instalación', '/install'),
                   ('Estado del proyecto', '/status'), ('Ejemplos', '/examples'),
                   ('Comunidad', '/community'), ('Buscar', '/search')]:
    entries.append({'title': title, 'url': url, 'desc': '', 'section': 'sitio'})

out = ROOT / 'src/data/searchIndex.ts'
header = ("export interface SearchEntry { title: string; url: string; desc: string; section: string }\n\n"
          "// Generado por scripts/gen_search.py — no editar a mano.\n"
          "export const SEARCH_INDEX: SearchEntry[] = ")
out.write_text(header + json.dumps(entries, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
print(f'{len(entries)} entradas -> {out}')
