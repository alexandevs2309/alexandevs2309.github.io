import React from 'react';
import { Redirect } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Legacy route from the previous website: in Astro, /novedades redirected to /estado.
// Here /status is the project status page (also available under /en/).
export default function NovedadesRedirect(): React.JSX.Element {
  const to = useBaseUrl('/status');
  return <Redirect to={to} />;
}
