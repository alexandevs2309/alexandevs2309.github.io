import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { ExternalLink } from 'lucide-react';
import StatusBadge from '../components/basilisco/StatusBadge';
import { CAPABILITIES, PHASES, PLATFORM_BUILDS, PROJECT } from '../data/project';

export default function Status(): React.JSX.Element {
  const groups = {
    estable: CAPABILITIES.filter((c) => c.state === 'estable'),
    experimental: CAPABILITIES.filter((c) => c.state === 'experimental'),
    'no-certificado': CAPABILITIES.filter((c) => c.state === 'no-certificado'),
  } as const;
  const titles: Record<string, string> = {
    estable: 'Implementado y garantizado (perfil v0.4)',
    experimental: 'Experimental (línea 0.8.x)',
    'no-certificado': 'Limitaciones conocidas / no certificado',
  };

  return (
    <Layout
      title="Estado del proyecto BASILISCO"
      description="Transparencia técnica: versión 0.8.1, perfil v0.4, funcionalidades implementadas, experimentales y limitaciones conocidas de BASILISCO.">
      <main className="container py-10 md:py-14">
        <p className="text-caption uppercase tracking-[0.2em] text-basilisco-primary font-semibold">Estado del proyecto</p>
        <h1 className="font-editorial text-display-md text-basilisco-champagne mt-2 mb-4">Transparencia técnica</h1>
        <p className="text-body-lg text-basilisco-muted max-w-3xl">
          BASILISCO {PROJECT.version} es una versión <strong className="text-basilisco-champagne">0.x en desarrollo activo</strong>.
          El perfil de conformidad <strong className="text-basilisco-champagne">v0.4</strong> (ADR-0015) define el subconjunto
          garantizado; el resto evoluciona con cobertura variable. Esta página refleja ese estado tal cual,
          sin maquillar.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-basilisco-border border border-basilisco-border mt-8">
          {[
            ['Versión', PROJECT.version],
            ['Perfil garantizado', PROJECT.profile],
            ['Licencia', PROJECT.license],
            ['MSRV (fuente/cargo)', PROJECT.msrv],
          ].map(([k, v]) => (
            <div key={k} className="bg-basilisco-background px-5 py-5">
              <div className="text-caption uppercase tracking-wider text-basilisco-muted">{k}</div>
              <div className="font-editorial text-heading-md text-basilisco-champagne mt-1">{v}</div>
            </div>
          ))}
        </div>

        {(Object.keys(groups) as Array<keyof typeof groups>).map((key) => (
          <section key={key} className="mt-10">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge state={key} />
              <h2 className="text-heading-md text-basilisco-champagne m-0">{titles[key]}</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {groups[key].map((c) => (
                <div key={c.name} className="rounded-lg border border-basilisco-border bg-basilisco-surface px-4 py-3 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-body-sm text-basilisco-champagne font-medium">{c.name}</div>
                    <div className="text-caption text-basilisco-muted mt-0.5">{c.detail}</div>
                  </div>
                  <StatusBadge state={c.state} />
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-12">
          <h2 className="font-editorial text-heading-lg text-basilisco-champagne mb-4">Fases de desarrollo (DEVELOPMENT_STATE.md)</h2>
          <p className="text-body-sm text-basilisco-muted">
            Fases 00–15 cerradas/aprobadas con autorización humana explícita; la fase 16 no está autorizada
            ni iniciada. Evidencia registrada en el repo: workspace 1515 pruebas superadas / 0 fallidas,
            extensión VS Code 23/23, entre otras comprobaciones de la fase 15.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 mt-4">
            {PHASES.map(([n, name]) => (
              <div key={n} className="rounded-lg border border-basilisco-border bg-basilisco-surface px-3 py-2 text-body-sm flex gap-2">
                <span className="font-mono text-basilisco-primary font-semibold">{n}</span>
                <span className="text-basilisco-champagne/85">{name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-editorial text-heading-lg text-basilisco-champagne mb-4">Plataformas: certificación real</h2>
          <div className="grid gap-5">
            {[
              { os: 'Linux', builds: PLATFORM_BUILDS.filter((b) => b.platform.startsWith('Linux')) },
              { os: 'macOS', builds: PLATFORM_BUILDS.filter((b) => b.platform.startsWith('macOS')) },
              { os: 'Windows', builds: PLATFORM_BUILDS.filter((b) => b.platform.startsWith('Windows')) },
            ].map((group) => (
              <div key={group.os} className="rounded-[4px] border border-basilisco-border bg-basilisco-surface p-5">
                <h3 className="font-editorial text-heading-md text-basilisco-champagne m-0 mb-4">{group.os}</h3>
                <div className="space-y-3">
                  {group.builds.map((b) => (
                    <div key={b.platform + b.format} className="rounded-[4px] border border-basilisco-border bg-basilisco-background p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="m-0 text-basilisco-champagne font-semibold text-body-sm">{b.platform}</p>
                          <p className="m-0 mt-1 font-mono text-caption text-basilisco-muted">{b.format} · {b.state}</p>
                          {b.note && <p className="m-0 mt-1 text-caption text-warning">{b.note}</p>}
                        </div>
                        {b.url ? (
                          <a href={b.url} target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2 shrink-0 inline-flex items-center gap-1.5">
                            Descargar <ExternalLink size={13} />
                          </a>
                        ) : (
                          <span className="inline-flex items-center rounded-[4px] border border-basilisco-border px-3 py-2 font-mono text-caption text-basilisco-muted">No disponible</span>
                        )}
                      </div>
                      <div className="mt-3">
                        <p className="m-0 text-[10px] uppercase tracking-[0.14em] text-basilisco-muted font-mono">SHA-256</p>
                        <code className="block mt-1 font-mono text-[11px] text-basilisco-muted break-all whitespace-normal">{b.sha256}</code>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-caption text-basilisco-muted mt-3">
            Solo Linux x86_64 está certificado (smoke test). macOS Intel y Windows ARM64 no tienen binario en 0.8.1.
            Detalle completo y comandos en <Link to="/install" className="link">Instalación</Link>.
          </p>
        </section>

        <section className="mt-12 border-t border-basilisco-border pt-8">
          <h2 className="font-editorial text-heading-md text-basilisco-champagne mt-0 mb-4">Estado real (auditoría rápida)</h2>
          <p className="text-body-sm text-basilisco-muted mb-4">
            Resumen basado en el código de <code>nexo</code> y en <code>DEVELOPMENT_STATE.md</code> (fuente de verdad). No sustituye la evidencia del repo.
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              ['Qué es estable', 'Perfil v0.4 (subconjunto): sintaxis base, tipos básicos, control de flujo, funciones, decimal escalado.'],
              ['Qué es experimental', 'Gran parte de 0.8.x: tipos avanzados/generics, módulos avanzados, FFI C, concurrencia, backends nativo/WASM, partes de tooling/ecosistema.'],
              ['Certificación', 'Linux x86_64 verificado/certificación inicial (según evidencia de release). macOS/Windows/Linux ARM64: pendientes de certificación.'],
              ['Registry / self-update', 'Registry remoto verificado en entorno aislado (no servicio público productivo por defecto). Self-update con Ed25519+SHA-256+anti-downgrade; E2E adicionales pendientes.'],
            ].map(([k,v]) => (
              <div key={k} className="rounded-lg border border-basilisco-border bg-basilisco-surface px-4 py-3">
                <div className="text-caption uppercase tracking-wider text-basilisco-primary font-semibold">{k}</div>
                <div className="text-body-sm text-basilisco-champagne/85 mt-1">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3">
            <p className="m-0 text-body-sm text-basilisco-champagne">
              <strong>Hallazgo de coherencia:</strong> el manifiesto del prototipo declara <code>0.8.1</code>, el README del repo aún menciona <code>0.8.0</code> en algunos puntos, y crates.io sigue en <code>0.8.0</code> (verificado vía API): 0.8.1 está en GitHub Releases, así que <code>cargo install basilisco</code> instala 0.8.0 por ahora. Para “qué está publicado/certificado”, usa la release/tag y <code>DEVELOPMENT_STATE.md</code> como referencia.
            </p>
          </div>
        </section>

        <section className="mt-12 border-t border-basilisco-border pt-8">
          <h2 className="font-editorial text-heading-md text-basilisco-champagne mt-0 mb-4">Enlaces públicos verificables</h2>
          <ul className="space-y-2 text-body-sm m-0 p-0 list-none">
            {[
              ['Repositorio del lenguaje', PROJECT.repoUrl],
              ['Crate en crates.io (basilisco)', PROJECT.cratesUrl],
              ['Releases en GitHub (v0.8.1)', PROJECT.releasesUrl],
              ['docs.rs/basilisco (desde Cargo.toml)', PROJECT.docsRsUrl],
              ['Extensión en VS Marketplace', PROJECT.marketplaceUrl],
              ['DEVELOPMENT_STATE.md', 'https://github.com/alexandevs2309/nexo/blob/main/DEVELOPMENT_STATE.md'],
              ['ROADMAP.md', 'https://github.com/alexandevs2309/nexo/blob/main/ROADMAP.md'],
            ].map(([label, url]) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                  {label} <ExternalLink size={13} />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-caption text-basilisco-muted mt-4 m-0">
            No se publican informes privados, secretos ni credenciales. Si una funcionalidad no aparece
            enlazada aquí, trátala como no verificada.
          </p>
        </section>
      </main>
    </Layout>
  );
}
