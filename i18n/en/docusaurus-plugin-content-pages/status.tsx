import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { ExternalLink } from 'lucide-react';
import StatusBadge from '@site/src/components/basilisco/StatusBadge';
import { CAPABILITIES, PHASES, PLATFORM_BUILDS, PROJECT } from '@site/src/data/project.en';

export default function Status(): React.JSX.Element {
  const groups = {
    estable: CAPABILITIES.filter((c) => c.state === 'estable'),
    experimental: CAPABILITIES.filter((c) => c.state === 'experimental'),
    'no-certificado': CAPABILITIES.filter((c) => c.state === 'no-certificado'),
  } as const;
  const titles: Record<string, string> = {
    estable: 'Implemented and guaranteed (v0.4 profile)',
    experimental: 'Experimental (0.8.x line)',
    'no-certificado': 'Known limitations / not certified',
  };

  return (
    <Layout
      title="BASILISCO Project Status"
      description="Technical transparency: version 0.8.1, v0.4 profile, implemented and experimental features, and known limitations of BASILISCO.">
      <main className="container py-10 md:py-14">
        <p className="text-caption uppercase tracking-[0.2em] text-basilisco-primary font-semibold">Project status</p>
        <h1 className="font-editorial text-display-md text-basilisco-champagne mt-2 mb-4">Technical transparency</h1>
        <p className="text-body-lg text-basilisco-muted max-w-3xl">
          BASILISCO {PROJECT.version} is a <strong className="text-basilisco-champagne">0.x version in active development</strong>.
          The <strong className="text-basilisco-champagne">v0.4</strong> conformance profile (ADR-0015) defines the guaranteed
          subset; everything else evolves with varying coverage. This page reflects that status as it is,
          with no sugarcoating.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-basilisco-border border border-basilisco-border mt-8">
          {[
            ['Version', PROJECT.version],
            ['Guaranteed profile', PROJECT.profile],
            ['License', PROJECT.license],
            ['MSRV (source/cargo)', PROJECT.msrv],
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
          <h2 className="font-editorial text-heading-lg text-basilisco-champagne mb-4">Development phases (DEVELOPMENT_STATE.md)</h2>
          <p className="text-body-sm text-basilisco-muted">
            Phases 00–15 closed/approved with explicit human authorization; phase 16 is not authorized
            or started. Evidence recorded in the repo: workspace 1515 tests passed / 0 failed,
            VS Code extension 23/23, among other phase 15 checks.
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
          <h2 className="font-editorial text-heading-lg text-basilisco-champagne mb-4">Platforms: real certification</h2>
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
                            Download <ExternalLink size={13} />
                          </a>
                        ) : (
                          <span className="inline-flex items-center rounded-[4px] border border-basilisco-border px-3 py-2 font-mono text-caption text-basilisco-muted">Not available</span>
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
            Only Linux x86_64 is certified (smoke test). macOS Intel and Windows ARM64 have no binary in 0.8.1.
            Full details and commands in <Link to="/install" className="link">Installation</Link>.
          </p>
        </section>

        <section className="mt-12 border-t border-basilisco-border pt-8">
          <h2 className="font-editorial text-heading-md text-basilisco-champagne mt-0 mb-4">Real status (quick audit)</h2>
          <p className="text-body-sm text-basilisco-muted mb-4">
            Summary based on the <code>nexo</code> code and <code>DEVELOPMENT_STATE.md</code> (source of truth). It does not replace repo evidence.
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              ['What is stable', 'v0.4 profile (subset): basic syntax, basic types, control flow, functions, scaled decimal.'],
              ['What is experimental', 'Much of 0.8.x: advanced types/generics, advanced modules, C FFI, concurrency, native/WASM backends, parts of tooling/ecosystem.'],
              ['Certification', 'Linux x86_64 verified/initial certification (per release evidence). macOS/Windows/Linux ARM64: certification pending.'],
              ['Registry / self-update', 'Remote registry verified in an isolated environment (no public production service by default). Self-update with Ed25519+SHA-256+anti-downgrade; additional E2E pending.'],
            ].map(([k,v]) => (
              <div key={k} className="rounded-lg border border-basilisco-border bg-basilisco-surface px-4 py-3">
                <div className="text-caption uppercase tracking-wider text-basilisco-primary font-semibold">{k}</div>
                <div className="text-body-sm text-basilisco-champagne/85 mt-1">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3">
            <p className="m-0 text-body-sm text-basilisco-champagne">
              <strong>Coherence finding:</strong> the prototype manifest declares <code>0.8.1</code>, the repo README still mentions <code>0.8.0</code> in some places, and crates.io is still at <code>0.8.0</code> (verified via API): 0.8.1 is on GitHub Releases, so <code>cargo install basilisco</code> installs 0.8.0 for now. For “what is published/certified”, use the release/tag and <code>DEVELOPMENT_STATE.md</code> as reference.
            </p>
          </div>
        </section>

        <section className="mt-12 border-t border-basilisco-border pt-8">
          <h2 className="font-editorial text-heading-md text-basilisco-champagne mt-0 mb-4">Verifiable public links</h2>
          <ul className="space-y-2 text-body-sm m-0 p-0 list-none">
            {[
              ['Language repository', PROJECT.repoUrl],
              ['Crate on crates.io (basilisco)', PROJECT.cratesUrl],
              ['Releases on GitHub (v0.8.1)', PROJECT.releasesUrl],
              ['docs.rs/basilisco (from Cargo.toml)', PROJECT.docsRsUrl],
              ['Extension on VS Marketplace', PROJECT.marketplaceUrl],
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
            No private reports, secrets, or credentials are published. If a feature is not
            linked here, treat it as unverified.
          </p>
        </section>
      </main>
    </Layout>
  );
}
