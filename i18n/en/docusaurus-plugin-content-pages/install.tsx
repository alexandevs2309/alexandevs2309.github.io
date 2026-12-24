import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { Download, ExternalLink } from 'lucide-react';
import { PLATFORM_BUILDS, PROJECT } from '@site/src/data/project.en';

export default function Install(): React.JSX.Element {
  return (
    <Layout
      title="Install BASILISCO"
      description={`Install BASILISCO ${PROJECT.version} on Linux, macOS, or Windows. Binaries verified with SHA-256, cargo install, and build from source. No non-existent installers.`}>
      <main className="container py-10 md:py-14">
        <div className="blueprint-grid border border-basilisco-border px-5 py-4 mb-10 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-basilisco-muted">
          <span>v{PROJECT.version}</span>
          <span>Linux x86_64 · <span className="text-basilisco-primary">certified</span></span>
          <span>.deb · .tar.gz · .msi</span>
          <span>SHA-256 verified</span>
          <span className="ml-auto hidden md:inline">Direct download · SHA-256</span>
        </div>
        <p className="text-caption uppercase tracking-[0.2em] text-basilisco-primary font-semibold">Installation</p>
        <h1 className="font-editorial text-display-md text-basilisco-champagne mt-2 mb-3">Install BASILISCO {PROJECT.version}</h1>
        <p className="text-body-lg text-basilisco-muted max-w-3xl">
          Only real, verifiable methods. The binaries install <code className="text-basilisco-primary">basilisco</code> and its{' '}
          <code className="text-basilisco-primary">bsk</code> alias. Homebrew/apt/winget/Scoop package managers are{' '}
          <strong className="text-basilisco-champagne">planned, not available yet</strong>.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-8 max-w-4xl">
          <div className="terminal-window">
            <div className="terminal-header"><span className="text-caption font-mono text-basilisco-muted">Linux / macOS</span></div>
            <div className="terminal-body"><code>{PROJECT.installScriptSh}</code></div>
          </div>
          <div className="terminal-window">
            <div className="terminal-header"><span className="text-caption font-mono text-basilisco-muted">Windows (PowerShell)</span></div>
            <div className="terminal-body"><code>{PROJECT.installScriptPs}</code></div>
          </div>
        </div>

        <pre className="code-block mt-6 max-w-4xl overflow-x-auto"><code>{`# With Cargo (requires Rust 1.94+; crates.io still at 0.8.0)
cargo install basilisco

# From source
git clone https://github.com/alexandevs2309/nexo
cd nexo/prototipo && cargo build --release

# Installation check
basilisco --version   # BASILISCO 0.8.1
basilisco doctor      # version, rustc, cc, node, wasm target`}</code></pre>

        <h2 className="font-editorial text-heading-lg text-basilisco-champagne mt-12 mb-4">Official downloads</h2>
        <p className="text-body-sm text-basilisco-muted mt-0 mb-5 max-w-3xl">
          One card per operating system. Direct download button with its SHA-256 hash below it.
        </p>
        <div className="grid gap-5">
          {[
            { os: 'Linux', cmd: PROJECT.installScriptSh, cmdLabel: 'Quick install (Linux / macOS)', verifyLabel: 'Verify SHA-256', verifyCmd: 'sha256sum basilisco-<file>', builds: PLATFORM_BUILDS.filter((b) => b.platform.startsWith('Linux')) },
            { os: 'macOS', cmd: PROJECT.installScriptSh, cmdLabel: 'Quick install (macOS)', verifyLabel: 'Verify SHA-256', verifyCmd: 'shasum -a 256 basilisco-<file>', builds: PLATFORM_BUILDS.filter((b) => b.platform.startsWith('macOS')) },
            { os: 'Windows', cmd: PROJECT.installScriptPs, cmdLabel: 'Quick install (PowerShell)', verifyLabel: 'Verify SHA-256 (PowerShell)', verifyCmd: 'Get-FileHash .\\basilisco-<file> -Algorithm SHA256', builds: PLATFORM_BUILDS.filter((b) => b.platform.startsWith('Windows')) },
          ].map((group) => (
            <div key={group.os} className="rounded-[4px] border border-basilisco-border bg-basilisco-surface p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-editorial text-heading-md text-basilisco-champagne m-0">{group.os}</h3>
                <span className="font-mono text-caption text-basilisco-muted">{group.builds.length} build{group.builds.length === 1 ? '' : 's'}</span>
              </div>

              <div className="terminal-window mt-4">
                <div className="terminal-header"><span className="text-caption font-mono text-basilisco-muted">{group.cmdLabel}</span></div>
                <div className="terminal-body"><code>{group.cmd}</code></div>
              </div>

              <div className="terminal-window mt-3">
                <div className="terminal-header"><span className="text-caption font-mono text-basilisco-muted">{group.verifyLabel}</span></div>
                <div className="terminal-body"><code>{group.verifyCmd}</code></div>
              </div>

              <div className="mt-5 space-y-4">
                {group.builds.map((b) => (
                  <div key={b.platform + b.format} className="rounded-[4px] border border-basilisco-border bg-basilisco-background p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="m-0 text-basilisco-champagne font-semibold text-body-sm">{b.platform}</p>
                        <p className="m-0 mt-1 font-mono text-caption text-basilisco-muted">{b.format} · {b.state}</p>
                        {b.note && <p className="m-0 mt-2 text-caption text-warning">{b.note}</p>}
                      </div>
                      {b.url ? (
                        <a href={b.url} className="btn-primary !px-4 !py-2 shrink-0" target="_blank" rel="noopener noreferrer">
                          <Download size={14} /> Download {b.format}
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

        <div className="grid md:grid-cols-2 gap-10 mt-12 border-t border-basilisco-border pt-10">
          <div>
            <h3 className="font-editorial text-heading-md text-basilisco-champagne mt-0">Updates</h3>
            <p className="text-body-sm text-basilisco-muted">
              <code className="text-basilisco-primary">basilisco self-update</code> verifies the Ed25519 signature and
              SHA-256, with anti-downgrade protection. Manual alternative: download the new release and
              replace the binary (or reinstall the package for your platform).
            </p>
          </div>
          <div>
            <h3 className="font-editorial text-heading-md text-basilisco-champagne mt-0">Coming soon (not available)</h3>
            <ul className="text-body-sm text-basilisco-muted list-disc list-inside space-y-1">
              <li><code>brew install basilisco</code> — planned</li>
              <li><code>winget install Basilisco.Basilisco</code> — planned</li>
              <li><code>scoop install basilisco</code> — planned</li>
              <li>apt packages — planned</li>
            </ul>
          </div>
        </div>

        <p className="text-body-sm text-basilisco-muted mt-8">
          Having trouble? Run <code className="text-basilisco-primary">basilisco doctor</code> and check{' '}
          <Link to="/docs/troubleshooting/" className="link">Troubleshooting</Link> or{' '}
          <a href="https://github.com/alexandevs2309/nexo/issues" target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
            open an issue <ExternalLink size={13} />
          </a>.
        </p>
      </main>
    </Layout>
  );
}
