import React from 'react';
import { Redirect } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Ruta heredada de la web anterior: en Astro, /novedades redirigía a /estado.
// Aquí /status es la página de estado del proyecto (también bajo /en/).
export default function NovedadesRedirect(): React.JSX.Element {
  const to = useBaseUrl('/status');
  return <Redirect to={to} />;
}
