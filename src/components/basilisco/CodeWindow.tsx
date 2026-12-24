import React from 'react';

const KEYWORDS = new Set([
  'funcion', 'sea', 'var', 'const', 'retornar', 'mostrar', 'si', 'sino', 'mientras',
  'para', 'cada', 'en', 'usar', 'como', 'publico', 'tipo', 'trait', 'implementa',
  'coincidir', 'caso', 'intentar', 'rescatar', 'finalmente', 'error', 'romper',
  'continuar', 'verdadero', 'falso', 'nulo', 'entero', 'real', 'texto', 'booleano',
  'arreglo', 'lista', 'iniciar_tarea', 'esperar_tarea', 'crear_canal', 'enviar',
  'recibir', 'cerrar_canal', 'cargar_ffi', 'llamar_ffi', 'descargar_ffi', 'y', 'o', 'no',
]);

const TOKEN_RE = /(#.*$)|("(?:[^"\\]|\\.)*")|\b(\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?)\b|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)/gm;

export function highlightBasiliscoLine(line: string, lineKey: number): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let m: RegExpExecArray | null;
  let k = 0;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(line)) !== null) {
    const [tok, comment, str, num, id] = m;
    if (comment) nodes.push(<span key={k++} className="italic" style={{ color: 'var(--code-comment)' }}>{tok}</span>);
    else if (str) nodes.push(<span key={k++} style={{ color: 'var(--code-string)' }}>{tok}</span>);
    else if (num) nodes.push(<span key={k++} style={{ color: 'var(--code-number)' }}>{tok}</span>);
    else if (id && KEYWORDS.has(id)) nodes.push(<span key={k++} className="text-basilisco-primary font-semibold">{tok}</span>);
    else if (id) nodes.push(<span key={k++}>{tok}</span>);
    else nodes.push(<span key={k++}>{tok}</span>);
    if (tok.length === 0) TOKEN_RE.lastIndex++;
  }
  return nodes;
}

export default function CodeWindow({
  code,
  title = 'main.bsk',
  output,
  outputLabel = 'Salida',
  className = '',
}: {
  code: string;
  title?: string;
  output?: string;
  outputLabel?: string;
  className?: string;
}) {
  const lines = code.split('\n');
  return (
    <div className={`terminal-window shadow-elevation-3 ${className}`}>
      <div className="terminal-header">
        <span className="terminal-dot terminal-dot-close" />
        <span className="terminal-dot terminal-dot-minimize" />
        <span className="terminal-dot terminal-dot-maximize" />
        <span className="ml-3 text-caption font-mono text-basilisco-muted">{title}</span>
        <span className="ml-auto version-badge">{'BASILISCO 0.8.1'}</span>
      </div>
      <div className="terminal-body overflow-x-auto">
        <pre className="m-0">
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span className="select-none w-8 shrink-0 text-right pr-4" style={{ color: 'var(--code-lineno)' }}>{i + 1}</span>
              <code>{highlightBasiliscoLine(line, i)}</code>
            </div>
          ))}
        </pre>
      </div>
      {output !== undefined && (
        <div className="border-t border-basilisco-border bg-basilisco-surface px-5 py-3 font-mono text-code">
          <span className="text-basilisco-muted text-caption uppercase tracking-wider">{outputLabel}: </span>
          <span className="text-basilisco-champagne">{output}</span>
        </div>
      )}
    </div>
  );
}
