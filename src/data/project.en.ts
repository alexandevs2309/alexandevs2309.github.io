/**
 * Single verifiable source of truth for the BASILISCO project.
 * Data confirmed in the alexandevs2309/nexo repository (prototipo/Cargo.toml,
 * src/cli.rs, DEVELOPMENT_STATE.md) and in the previous website. Do not invent values here.
 */

export const PROJECT = {
  name: 'BASILISCO',
  tagline: 'A programming language in Spanish. Real engineering. Freedom to build.',
  version: '0.8.1',
  previousRelease: '0.8.0',
  profile: 'v0.4',
  license: 'Apache-2.0',
  msrv: 'Rust 1.94',
  status: '0.x — active development',
  repoUrl: 'https://github.com/alexandevs2309/nexo',
  cratesUrl: 'https://crates.io/crates/basilisco',
  docsRsUrl: 'https://docs.rs/basilisco',
  releasesUrl: 'https://github.com/alexandevs2309/nexo/releases',
  marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=alexandevs.basilisco',
  vscodePublishedVersion: '0.4.0',
  vscodeId: 'alexandevs.basilisco',
  installScriptSh: 'curl -fsSL https://alexandevs2309.github.io/get-basilisco.sh | bash',
  installScriptPs: 'irm https://alexandevs2309.github.io/get-basilisco.ps1 | iex',
} as const;

export type CapabilityState = 'estable' | 'experimental' | 'no-certificado';

export interface Capability {
  name: string;
  state: CapabilityState;
  detail: string;
}

export const CAPABILITIES: Capability[] = [
  { name: 'Lexer, parser, and semantic analysis', state: 'estable', detail: 'v0.4 profile verified' },
  { name: 'MIR-based VM (default engine)', state: 'estable', detail: 'Verified CFG, limits, and basic optimizer' },
  { name: 'Tree-Walk interpreter', state: 'estable', detail: 'Fallback with --motor=arbol' },
  { name: 'Primitive types and basic control flow', state: 'estable', detail: 'entero, decimal, real, texto, logico, nulo' },
  { name: 'Modules, packages, and lockfile', state: 'estable', detail: 'basilisco.toml / basilisco.lock' },
  { name: 'basilisco/bsk CLI (core)', state: 'estable', detail: 'run, analizar, formatear, inicializar, probar, instalar' },
  { name: 'Generics, structs, enums/ADTs, traits, coincidir', state: 'experimental', detail: '0.8.x line, variable coverage by engine' },
  { name: 'para cada, intentar/rescatar, ranges, romper/continuar', state: 'experimental', detail: 'Extensions beyond the v0.4 profile' },
  { name: 'Concurrency (tasks + FIFO channels)', state: 'experimental', detail: 'Phase 10 approved; no cancellation/timeout' },
  { name: 'C ABI FFI (scalars and text)', state: 'experimental', detail: 'Phase 11 approved; errors E1070–E1082' },
  { name: 'Native and WASM backends', state: 'experimental', detail: 'Limited coverage; reject FFI (BAS-7124)' },
  { name: 'File I/O and growing stdlib', state: 'experimental', detail: 'abrir/escribir_linea/leer_linea/leer_todo/escribir/cerrar and path shortcuts (prototype)' },
  { name: 'LSP, DAP, REPL, and formatter', state: 'experimental', detail: 'Phase 13 approved; VS Code 0.4.0 published' },
  { name: 'Task cancellation/timeout', state: 'no-certificado', detail: 'Outside guarantee in 0.8.1' },
  { name: 'FFI: callbacks, C structs, sandbox', state: 'no-certificado', detail: 'Explicitly not supported' },
  { name: 'Production public remote registry', state: 'no-certificado', detail: 'Verified only in an isolated environment (R6)' },
  { name: 'Homebrew / apt / winget / Scoop', state: 'no-certificado', detail: 'Planned, not yet available' },
];

export interface PlatformBuild {
  platform: string;
  format: string;
  state: string;
  sha256: string;
  url?: string;
  note?: string;
}

export const PLATFORM_BUILDS: PlatformBuild[] = [
  {
    platform: 'Linux x86_64',
    format: '.deb',
    state: 'Certified (smoke test)',
    sha256: 'ba385fba6c4e7784520433b67010a312cb25441cd9505b71444ed55c4abdcaa6',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco_0.8.1_amd64.deb',
  },
  {
    platform: 'Linux x86_64',
    format: '.tar.gz',
    state: 'CI build',
    sha256: 'c74f7a916c6beb3176427f2bbc48b4309dfa44001d52661072e0c456e25a651a',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco-0.8.1-linux-x86_64.tar.gz',
  },
  {
    platform: 'Linux ARM64',
    format: '.deb / .tar.gz',
    state: 'CI build (not certified)',
    sha256: '5da5d6c39fe95f985b79d560d56a657319ecd4a8dae69c60608f7260e940787a',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco_0.8.1_arm64.deb',
  },
  {
    platform: 'macOS Apple Silicon (ARM64)',
    format: '.tar.gz',
    state: 'CI build (not certified)',
    sha256: '6c2d29dba7ae3020876e9ad080269114667eab36b61a74c1c5de784ff8e30b66',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco-0.8.1-macos-arm64.tar.gz',
    note: 'Not signed or notarized: macOS may block the first run.',
  },
  {
    platform: 'Windows x64',
    format: '.msi',
    state: 'CI build (not certified)',
    sha256: '9014388b7af1e561bdaa8b28f98556f545941858a300fd3e1e3242802eddab2c',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.1/basilisco-0.8.1-windows-x64.msi',
    note: 'Not signed: Windows SmartScreen may show a warning.',
  },
  { platform: 'macOS Intel (x86_64)', format: '—', state: 'Not available', sha256: '—' },
  { platform: 'Windows ARM64', format: '—', state: 'Not available (to be confirmed)', sha256: '—' },
];

export const HERO_EXAMPLE = `funcion promedio(notas) {
  sea suma = 0
  sea cuenta = 0
  para cada n en notas {
    suma = suma + n
    cuenta = cuenta + 1
  }
  retornar suma / cuenta
}
mostrar promedio([8, 6, 10, 8])`;

export const HERO_OUTPUT = '8';

export const PLAYGROUND_EXAMPLES: { id: string; title: string; code: string; output: string; state: string }[] = [
  {
    id: 'promedio',
    title: 'Average (canonical)',
    code: HERO_EXAMPLE,
    output: HERO_OUTPUT,
    state: 'Verified with 0.8.1 · para cada experimental',
  },
  {
    id: 'hola',
    title: 'Hello world with function',
    code: `funcion saludar(nombre) {
  retornar "Hola, " + nombre
}
mostrar saludar("BASILISCO")`,
    output: 'Hola, BASILISCO',
    state: 'v0.4 profile',
  },
  {
    id: 'factorial',
    title: 'Recursive factorial',
    code: `funcion factorial(n: entero) -> entero {
  si n <= 1 { retornar 1 }
  retornar n * factorial(n - 1)
}
mostrar factorial(5)`,
    output: '120',
    state: 'v0.4 profile',
  },
  {
    id: 'suma',
    title: 'Sum with while',
    code: `sea suma = 0
sea i = 1
mientras i <= 10 {
  suma = suma + i
  i = i + 1
}
mostrar suma`,
    output: '55',
    state: 'v0.4 profile',
  },
  {
    id: 'decimal',
    title: 'Exact decimal',
    code: `sea precio = 19.99
mostrar precio * 3`,
    output: '59.97',
    state: 'v0.4 profile · exact decimal, f64 real',
  },
];

export const PHASES = [
  ['00', 'Audit and baseline'],
  ['01', 'WASM backend fix'],
  ['02', 'Concurrency/channels fix'],
  ['03', 'HIR/MIR semantic validators'],
  ['04', 'Engine semantic unification'],
  ['05', 'Native backend and first-class functions'],
  ['06', 'Advanced type system'],
  ['07', 'Generics and monomorphization'],
  ['08', 'Structs, enums, ADTs, traits, pattern matching'],
  ['09', 'Standard library'],
  ['10', 'Robust concurrency'],
  ['11', 'FFI and interoperability'],
  ['12', 'Packages and remote registry'],
  ['13', 'LSP, DAP, REPL, and tools'],
  ['14', 'Comprehensive audit and stabilization'],
  ['15', 'Ecosystem & Toolchain Autonomy'],
] as const;
