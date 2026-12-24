import type { ReactNode } from 'react';

/**
 * Augmentación de tipos para @theme/Layout.
 * El alias de @docusaurus/module-type-aliases solo declara `children`, pero el
 * Layout real de theme-classic acepta `title` y `description` (los usa para
 * <title> y meta description). Esto alinea tsc con el runtime sin swizzlear
 * el componente completo.
 */
declare module '@theme/Layout' {
  interface Props {
    readonly title?: string;
    readonly description?: string;
    readonly children?: ReactNode;
  }
}

export {};
