---
sidebar_position: 1
title: 'Instalación'
description: 'Métodos de instalación de BASILISCO por plataforma'
---

# Instalación

BASILISCO se distribuye como binarios precompilados para las principales plataformas, vía `cargo install` desde crates.io, y mediante scripts de instalación. Todos los métodos instalan los binarios `basilisco` y `bsk` (alias).

## Versión actual: 0.8.1

Requiere **Rust 1.94+** para compilar desde fuente. Los binarios precompilados no requieren Rust.

## Descargas oficiales

<div className="grid gap-5">

<div className="rounded-[4px] border border-basilisco-border bg-basilisco-surface p-5 md:p-6">
  <h3 className="font-editorial text-heading-md text-basilisco-champagne m-0 mb-4">Linux</h3>

  <div className="terminal-window mb-5">
    <div className="terminal-header"><span className="text-caption font-mono text-basilisco-muted">Instalación rápida (Linux / macOS)</span></div>
    <div className="terminal-body"><code>curl -fsSL https://alexandevs2309.github.io/get-basilisco.sh | bash</code></div>
  </div>

  <div className="terminal-window mb-5">
    <div className="terminal-header"><span className="text-caption font-mono text-basilisco-muted">Verificar SHA-256</span></div>
    <div className="terminal-body"><code>sha256sum basilisco-&lt;archivo&gt;</code></div>
  </div>

  <div className="space-y-4">
    <div className="rounded-[4px] border border-basilisco-border bg-basilisco-background p-4">
      <p className="m-0 text-basilisco-champagne font-semibold text-body-sm">Linux x86_64 (certificado — smoke test v0.8.0)</p>
      <p className="m-0 mt-1 font-mono text-caption text-basilisco-muted">.deb</p>
      <div className="mt-3">
        <a href="https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco_0.8.1_amd64.deb" className="btn-primary !px-4 !py-2 inline-flex items-center gap-2" target="_blank" rel="noopener noreferrer">Descargar .deb</a>
      </div>
      <div className="mt-3">
        <p className="m-0 text-[10px] uppercase tracking-[0.14em] text-basilisco-muted font-mono">SHA-256</p>
        <code className="block mt-1 font-mono text-[11px] text-basilisco-muted break-all whitespace-normal">ba385fba6c4e7784520433b67010a312cb25441cd9505b71444ed55c4abdcaa6</code>
      </div>
    </div>

    <div className="rounded-[4px] border border-basilisco-border bg-basilisco-background p-4">
      <p className="m-0 text-basilisco-champagne font-semibold text-body-sm">Linux x86_64</p>
      <p className="m-0 mt-1 font-mono text-caption text-basilisco-muted">.tar.gz</p>
      <div className="mt-3">
        <a href="https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco-0.8.1-linux-x86_64.tar.gz" className="btn-primary !px-4 !py-2 inline-flex items-center gap-2" target="_blank" rel="noopener noreferrer">Descargar .tar.gz</a>
      </div>
      <div className="mt-3">
        <p className="m-0 text-[10px] uppercase tracking-[0.14em] text-basilisco-muted font-mono">SHA-256</p>
        <code className="block mt-1 font-mono text-[11px] text-basilisco-muted break-all whitespace-normal">c74f7a916c6beb3176427f2bbc48b4309dfa44001d52661072e0c456e25a651a</code>
      </div>
    </div>

    <div className="rounded-[4px] border border-basilisco-border bg-basilisco-background p-4">
      <p className="m-0 text-basilisco-champagne font-semibold text-body-sm">Linux ARM64 (CI build, no certificado)</p>
      <p className="m-0 mt-1 font-mono text-caption text-basilisco-muted">.deb / .tar.gz</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <a href="https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco_0.8.1_arm64.deb" className="btn-primary !px-4 !py-2 inline-flex items-center gap-2" target="_blank" rel="noopener noreferrer">Descargar .deb</a>
        <a href="https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco-0.8.1-linux-arm64.tar.gz" className="btn-secondary !px-4 !py-2 inline-flex items-center gap-2" target="_blank" rel="noopener noreferrer">Descargar .tar.gz</a>
      </div>
      <div className="mt-3">
        <p className="m-0 text-[10px] uppercase tracking-[0.14em] text-basilisco-muted font-mono">SHA-256 (.deb)</p>
        <code className="block mt-1 font-mono text-[11px] text-basilisco-muted break-all whitespace-normal">5da5d6c39fe95f985b79d560d56a657319ecd4a8dae69c60608f7260e940787a</code>
      </div>
      <div className="mt-2">
        <p className="m-0 text-[10px] uppercase tracking-[0.14em] text-basilisco-muted font-mono">SHA-256 (.tar.gz)</p>
        <code className="block mt-1 font-mono text-[11px] text-basilisco-muted break-all whitespace-normal">c0e2124b1a1c0190cc91b62473ba6b5252b71593ec87ac49e4692761628fd134</code>
      </div>
    </div>
  </div>

  <div className="mt-5">
    <p className="m-0 text-[10px] uppercase tracking-[0.14em] text-basilisco-muted font-mono mb-2">Comandos (manual)</p>

```bash
# .deb (Debian/Ubuntu)
sudo dpkg -i basilisco_0.8.1_amd64.deb

# .tar.gz (cualquier distro)
tar -xzf basilisco-0.8.1-linux-x86_64.tar.gz
sudo mv basilisco /usr/local/bin/
sudo mv bsk /usr/local/bin/
```

  </div>
</div>

<div className="rounded-[4px] border border-basilisco-border bg-basilisco-surface p-5 md:p-6">
  <h3 className="font-editorial text-heading-md text-basilisco-champagne m-0 mb-4">macOS</h3>

  <div className="terminal-window mb-5">
    <div className="terminal-header"><span className="text-caption font-mono text-basilisco-muted">Instalación rápida (macOS)</span></div>
    <div className="terminal-body"><code>curl -fsSL https://alexandevs2309.github.io/get-basilisco.sh | bash</code></div>
  </div>

  <div className="terminal-window mb-5">
    <div className="terminal-header"><span className="text-caption font-mono text-basilisco-muted">Verificar SHA-256</span></div>
    <div className="terminal-body"><code>shasum -a 256 basilisco-&lt;archivo&gt;</code></div>
  </div>

  <div className="space-y-4">
    <div className="rounded-[4px] border border-basilisco-border bg-basilisco-background p-4">
      <p className="m-0 text-basilisco-champagne font-semibold text-body-sm">Apple Silicon ARM64 (CI build, no certificado)</p>
      <p className="m-0 mt-1 font-mono text-caption text-basilisco-muted">.tar.gz</p>
      <p className="m-0 mt-2 text-caption text-warning">No firmado ni notarizado: macOS puede bloquear la primera ejecución.</p>
      <div className="mt-3">
        <a href="https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco-0.8.1-macos-arm64.tar.gz" className="btn-primary !px-4 !py-2 inline-flex items-center gap-2" target="_blank" rel="noopener noreferrer">Descargar .tar.gz</a>
      </div>
      <div className="mt-3">
        <p className="m-0 text-[10px] uppercase tracking-[0.14em] text-basilisco-muted font-mono">SHA-256</p>
        <code className="block mt-1 font-mono text-[11px] text-basilisco-muted break-all whitespace-normal">6c2d29dba7ae3020876e9ad080269114667eab36b61a74c1c5de784ff8e30b66</code>
      </div>
    </div>

    <div className="rounded-[4px] border border-basilisco-border bg-basilisco-background p-4">
      <p className="m-0 text-basilisco-champagne font-semibold text-body-sm">macOS Intel (x86_64)</p>
      <p className="m-0 mt-1 font-mono text-caption text-basilisco-muted">No disponible (pendiente de certificación).</p>
    </div>
  </div>

  <div className="mt-5">
    <p className="m-0 text-[10px] uppercase tracking-[0.14em] text-basilisco-muted font-mono mb-2">Si macOS bloquea el binario</p>

```bash
xattr -d com.apple.quarantine basilisco
xattr -d com.apple.quarantine bsk
```

  </div>
</div>

<div className="rounded-[4px] border border-basilisco-border bg-basilisco-surface p-5 md:p-6">
  <h3 className="font-editorial text-heading-md text-basilisco-champagne m-0 mb-4">Windows</h3>

  <div className="terminal-window mb-5">
    <div className="terminal-header"><span className="text-caption font-mono text-basilisco-muted">Instalación rápida (PowerShell)</span></div>
    <div className="terminal-body"><code>irm https://alexandevs2309.github.io/get-basilisco.ps1 | iex</code></div>
  </div>

  <div className="terminal-window mb-5">
    <div className="terminal-header"><span className="text-caption font-mono text-basilisco-muted">Verificar SHA-256 (PowerShell)</span></div>
    <div className="terminal-body"><code>Get-FileHash .\basilisco-&lt;archivo&gt; -Algorithm SHA256</code></div>
  </div>

  <div className="space-y-4">
    <div className="rounded-[4px] border border-basilisco-border bg-basilisco-background p-4">
      <p className="m-0 text-basilisco-champagne font-semibold text-body-sm">Windows x64 (CI build, no certificado)</p>
      <p className="m-0 mt-1 font-mono text-caption text-basilisco-muted">.msi</p>
      <p className="m-0 mt-2 text-caption text-warning">No firmado: Windows SmartScreen puede mostrar una advertencia.</p>
      <div className="mt-3">
        <a href="https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco-0.8.1-windows-x64.msi" className="btn-primary !px-4 !py-2 inline-flex items-center gap-2" target="_blank" rel="noopener noreferrer">Descargar .msi</a>
      </div>
      <div className="mt-3">
        <p className="m-0 text-[10px] uppercase tracking-[0.14em] text-basilisco-muted font-mono">SHA-256</p>
        <code className="block mt-1 font-mono text-[11px] text-basilisco-muted break-all whitespace-normal">9014388b7af1e561bdaa8b28f98556f545941858a300fd3e1e3242802eddab2c</code>
      </div>
    </div>

    <div className="rounded-[4px] border border-basilisco-border bg-basilisco-background p-4">
      <p className="m-0 text-basilisco-champagne font-semibold text-body-sm">Windows ARM64</p>
      <p className="m-0 mt-1 font-mono text-caption text-basilisco-muted">No disponible (por confirmar).</p>
    </div>
  </div>
</div>

</div>

## Cargo (cualquier plataforma con Rust)

```bash
cargo install basilisco
# Instala basilisco y bsk en ~/.cargo/bin
```

Requiere **Rust 1.94+** (`rustup update stable`).

## Desde código fuente

```bash
git clone https://github.com/alexandevs2309/nexo
cd nexo/prototipo
cargo build --release
# Binarios en target/release/basilisco y target/release/bsk
```

## Verificación de instalación

```bash
basilisco --version
# BASILISCO 0.8.1

bsk --version
# BASILISCO 0.8.1

basilisco doctor
# Diagnóstico: versión, rustc, cc, node, wasm target
```

## Gestores de paquetes (planificados, no disponibles)

| Gestor | Comando | Estado |
|--------|---------|--------|
| Homebrew | `brew install basilisco` | ❌ Planificado |
| apt | `apt install basilisco` | ❌ Planificado |
| winget | `winget install Basilisco.Basilisco` | ❌ Planificado |
| Scoop | `scoop install basilisco` | ❌ Planificado |

## Solución de problemas

Consulta la sección de [Resolución de problemas](/docs/troubleshooting/) si encuentras algún error durante la instalación.
