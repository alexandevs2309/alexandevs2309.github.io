import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useColorMode } from '@docusaurus/theme-common';
import { useHistory } from '@docusaurus/router';
import { Moon, Search, Sun } from 'lucide-react';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { PROJECT } from '../data/project';

/**
 * Único toggle de tema del sitio: binario claro/oscuro.
 * (El toggle por defecto de Docusaurus cicla sistema→claro→oscuro y se repite
 * en navbar, sidebar móvil y sidebar de docs; con disableSwitch desaparece y
 * este botón —siempre en la barra— es la única vía.)
 * Registra además el atajo ⌘K / Ctrl+K → /search.
 */
export function ThemeToggle(): React.JSX.Element {
  const { i18n } = useDocusaurusContext();
  const isEn = i18n.currentLocale === 'en';
  const { colorMode, setColorMode } = useColorMode();
  const history = useHistory();
  const searchUrl = useBaseUrl('/search');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        history.push(searchUrl);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [history, searchUrl]);

  const isDark = colorMode === 'dark';
  return (
    <div className="navbar__item navbar-theme-toggle-wrap">
      <button
        type="button"
        className="navbar-theme-toggle"
        onClick={() => setColorMode(isDark ? 'light' : 'dark')}
        aria-label={isEn ? (isDark ? 'Switch to light theme' : 'Switch to dark theme') : (isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro')}
        title={isEn ? (isDark ? 'Light theme' : 'Dark theme') : (isDark ? 'Tema claro' : 'Tema oscuro')}>
        {isDark ? <Sun size={17} /> : <Moon size={17} />}
      </button>
    </div>
  );
}

/** Píldora de búsqueda estilo React.dev: enlaza a /search y anuncia el atajo ⌘K. */
export function SearchPill(): React.JSX.Element {
  const { i18n } = useDocusaurusContext();
  const isEn = i18n.currentLocale === 'en';
  const searchUrl = useBaseUrl('/search');
  const [shortcut, setShortcut] = useState('⌘K');

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(window.navigator.platform)) {
      setShortcut('Ctrl K');
    }
  }, []);

  return (
    <div className="navbar__item navbar-search-wrap">
      <Link className="navbar-search-pill" to={searchUrl} aria-label={isEn ? 'Search the documentation' : 'Buscar en la documentación'}>
        <Search size={14} />
        <span>
          <Translate id="navbar.search.placeholder" description="Texto de la píldora de búsqueda de la navbar">
            Buscar
          </Translate>
        </span>
        <kbd>{shortcut}</kbd>
      </Link>
    </div>
  );
}

/** Chip de versión junto a los enlaces: salta al estado del proyecto. */
export function VersionChip(): React.JSX.Element {
  const { i18n } = useDocusaurusContext();
  const isEn = i18n.currentLocale === 'en';
  const statusUrl = useBaseUrl('/status');
  return (
    <div className="navbar__item navbar-version-wrap">
      <Link className="navbar-version-chip" to={statusUrl} title={isEn ? 'Project status' : 'Estado del proyecto'}>
        v{PROJECT.version}
      </Link>
    </div>
  );
}
