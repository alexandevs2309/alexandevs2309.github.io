/**
 * Fuente única de verdad verificable del proyecto BASILISCO.
 * Datos confirmados en el repositorio alexandevs2309/nexo (prototipo/Cargo.toml,
 * src/cli.rs, DEVELOPMENT_STATE.md) y en la web anterior. No inventar valores aquí.
 */

export const PROJECT = {
  name: 'BASILISCO',
  tagline: 'Un lenguaje de programación en español. Ingeniería real. Libertad para construir.',
  version: '0.8.2',
  previousRelease: '0.8.1',
  profile: 'v0.4',
  license: 'Apache-2.0',
  msrv: 'Rust 1.94',
  status: '0.x — desarrollo activo',
  repoUrl: 'https://github.com/alexandevs2309/nexo',
  cratesUrl: 'https://crates.io/crates/basilisco',
  docsRsUrl: 'https://docs.rs/basilisco',
  releasesUrl: 'https://github.com/alexandevs2309/nexo/releases',
  marketplaceUrl: 'https://marketplace.visualstudio.com/items?itemName=alexandevs.basilisco',
  vscodePublishedVersion: '0.4.0',
  vscodeId: 'alexandevs.basilisco',
  installScriptSh: 'curl -fsSL https://basilisco.lat/get-basilisco.sh | bash',
  installScriptPs: 'irm https://basilisco.lat/get-basilisco.ps1 | iex',
} as const;

export type CapabilityState = 'estable' | 'experimental' | 'no-certificado';

export interface Capability {
  name: string;
  state: CapabilityState;
  detail: string;
}

export const CAPABILITIES: Capability[] = [
  { name: 'Lexer, parser y análisis semántico', state: 'estable', detail: 'Perfil v0.4 aprobado (ADR-0015)' },
  { name: 'VM sobre MIR (motor por defecto)', state: 'estable', detail: 'CFG verificado, límites y optimizador básico' },
  { name: 'Intérprete Tree-Walk', state: 'estable', detail: 'Fallback con --motor=arbol' },
  { name: 'Tipos primitivos y basic control flow', state: 'estable', detail: 'entero, decimal, real, texto, logico, nulo' },
  { name: 'Módulos, paquetes y lockfile', state: 'estable', detail: 'basilisco.toml / basilisco.lock' },
  { name: 'CLI basilisco/bsk (núcleo)', state: 'estable', detail: 'run, analizar, formatear, inicializar, probar, instalar' },
  { name: 'Genéricos, structs, enums/ADTs, traits, coincidir', state: 'experimental', detail: 'Línea 0.8.x, cobertura variable por motor' },
  { name: 'para cada, intentar/rescatar, rangos, romper/continuar', state: 'experimental', detail: 'Extensiones más allá del perfil v0.4' },
  { name: 'Concurrencia (tareas + canales FIFO)', state: 'experimental', detail: 'Fase 10 aprobada; canales FIFO y handles' },
  { name: 'FFI ABI C (escalares y texto)', state: 'experimental', detail: 'Fase 11 aprobada; errores E1070–E1082; aislamiento por contexto' },
  { name: 'Backends nativo y WASM', state: 'experimental', detail: 'Cobertura limitada; rechazan FFI (BAS-7124)' },
  { name: 'E/S de archivos y stdlib en crecimiento', state: 'experimental', detail: 'abrir/escribir_linea/leer_linea/leer_todo/escribir/cerrar y atajos por ruta (prototipo)' },
  { name: 'LSP, DAP, REPL y formateador', state: 'experimental', detail: 'Fase 13 aprobada; VS Code 0.4.0 publicada' },
  { name: 'Cancelación/timeout de tareas', state: 'experimental', detail: 'Cooperativa en 0.8.2 (cancelar_tarea, recibir con timeout, esperar_todas_tareas); sin cancelación forzosa ni puntos en bucles de usuario' },
  { name: 'FFI: callbacks, structs C, sandbox', state: 'no-certificado', detail: 'Explícitamente no soportado' },
  { name: 'Registro remoto público en producción', state: 'no-certificado', detail: 'Verificado solo en entorno aislado (R6)' },
  { name: 'Homebrew / apt / winget / Scoop', state: 'no-certificado', detail: 'Planificados, aún no disponibles' },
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
    state: 'CI build (no certificado)',
    sha256: '331c6dbb03bf72188e6356d9d66daf3a70c1bad9375617e15cd8bb2bb5e7e40a',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.2/basilisco_0.8.2_amd64.deb',
  },
  {
    platform: 'Linux x86_64',
    format: '.tar.gz',
    state: 'CI build',
    sha256: '7bf54793a6719cbe453e5889ed41b6bdc1709b37290ceb4d34f6f3d7c12a8b98',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.2/basilisco-0.8.2-linux-x86_64.tar.gz',
  },
  {
    platform: 'Linux ARM64',
    format: '.deb',
    state: 'CI build (no certificado)',
    sha256: 'bf63f5a570c5a9931d1c23d803c300083e61c931b4dc296affe8ce737bfae32f',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.2/basilisco_0.8.2_arm64.deb',
  },
  {
    platform: 'Linux ARM64',
    format: '.tar.gz',
    state: 'CI build',
    sha256: '1ee3813d28a7d9f1028c43d4add741ddb74b0236b9783a9d4ae7bcc7d4cacd22',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.2/basilisco-0.8.2-linux-arm64.tar.gz',
  },
  {
    platform: 'macOS Apple Silicon (ARM64)',
    format: '.tar.gz',
    state: 'CI build (no certificado)',
    sha256: '96093286a3bece89d0b2137eb12ed6c8dd7e63fea6cf1d438bffabb0e8f5691d',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.2/basilisco-0.8.2-macos-arm64.tar.gz',
    note: 'No firmado ni notarizado: macOS puede bloquear la primera ejecución.',
  },
  {
    platform: 'macOS Intel (x86_64)',
    format: '.tar.gz',
    state: 'CI build (no certificado)',
    sha256: '08767a2dc90f87bc8c261d5ad11f1cd14ada752f5a759d817562c3244ff4945f',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.2/basilisco-0.8.2-macos-x64.tar.gz',
    note: 'No firmado ni notarizado: macOS puede bloquear la primera ejecución.',
  },
  {
    platform: 'Windows x64',
    format: '.msi',
    state: 'CI build (no certificado)',
    sha256: 'd3564b3042958304bfce3ff82f18d5a324a0cb0ff76cb8f70164e7daa1e4a6b5',
    url: 'https://github.com/alexandevs2309/nexo/releases/download/v0.8.2/basilisco-0.8.2-windows-x86_64.msi',
    note: 'No firmado: Windows SmartScreen puede mostrar una advertencia.',
  },
  { platform: 'Windows ARM64', format: '—', state: 'No disponible (por confirmar)', sha256: '—' },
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
    title: 'Promedio (canónico)',
    code: HERO_EXAMPLE,
    output: HERO_OUTPUT,
    state: 'Verificado con 0.8.2 · para cada experimental',
  },
  {
    id: 'hola',
    title: 'Hola mundo con función',
    code: `funcion saludar(nombre) {
  retornar "Hola, " + nombre
}
mostrar saludar("BASILISCO")`,
    output: 'Hola, BASILISCO',
    state: 'Perfil v0.4',
  },
  {
    id: 'factorial',
    title: 'Factorial recursivo',
    code: `funcion factorial(n: entero) -> entero {
  si n <= 1 { retornar 1 }
  retornar n * factorial(n - 1)
}
mostrar factorial(5)`,
    output: '120',
    state: 'Perfil v0.4',
  },
  {
    id: 'suma',
    title: 'Suma con mientras',
    code: `sea suma = 0
sea i = 1
mientras i <= 10 {
  suma = suma + i
  i = i + 1
}
mostrar suma`,
    output: '55',
    state: 'Perfil v0.4',
  },
  {
    id: 'decimal',
    title: 'Decimal exacto',
    code: `sea precio = 19.99
mostrar precio * 3`,
    output: '59.97',
    state: 'Perfil v0.4 · decimal exacto, real f64',
  },
];

export const PHASES = [
  ['00', 'Auditoría y línea base'],
  ['01', 'Corrección backend WASM'],
  ['02', 'Corrección concurrencia/canales'],
  ['03', 'Validadores semánticos HIR/MIR'],
  ['04', 'Unificación semántica de motores'],
  ['05', 'Backend nativo y funciones primera clase'],
  ['06', 'Sistema de tipos avanzado'],
  ['07', 'Genéricos y monomorfización'],
  ['08', 'Structs, enums, ADTs, traits, pattern matching'],
  ['09', 'Biblioteca estándar'],
  ['10', 'Concurrencia robusta'],
  ['11', 'FFI e interoperabilidad'],
  ['12', 'Paquetes y registro remoto'],
  ['13', 'LSP, DAP, REPL y herramientas'],
  ['14', 'Auditoría integral y estabilización'],
  ['15', 'Ecosystem & Toolchain Autonomy'],
] as const;
