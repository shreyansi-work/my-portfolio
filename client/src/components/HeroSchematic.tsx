import { useState, type CSSProperties } from 'react';

const layers = [
  {
    key: 'interface',
    n: '01',
    label: 'Interface',
    short: 'React · RN · TS',
    detail: 'React.js, React Native and TypeScript — responsive product interfaces that stay fast as features grow.',
    left: '25%',
    top: '21%',
  },
  {
    key: 'services',
    n: '02',
    label: 'Services',
    short: 'Node · Nest · Express',
    detail: 'REST APIs, authentication, payments and real-time channels built with Node.js, Express.js and NestJS.',
    left: '75%',
    top: '21%',
  },
  {
    key: 'data',
    n: '03',
    label: 'Data',
    short: 'Postgres · Mongo · pgvector',
    detail: 'Relational and document stores, Prisma, Redis and pgvector — schema, queries and integrations.',
    left: '25%',
    top: '79%',
  },
  {
    key: 'ai',
    n: '04',
    label: 'Intelligence',
    short: 'Python · RAG · MCP',
    detail: 'Python and FastAPI services: document ingestion, embeddings, retrieval with citations, agents and MCP tools.',
    left: '75%',
    top: '79%',
  },
] as const;

type LayerKey = (typeof layers)[number]['key'];

export default function HeroSchematic() {
  const [active, setActive] = useState<LayerKey>('ai');
  const current = layers.find((layer) => layer.key === active) ?? layers[3];

  return (
    <div
      className="relative"
      style={
        {
          ['--accent' as string]: 'var(--acc-flare)',
          ['--accent-soft' as string]: 'var(--acc-flare-soft)',
          ['--accent-line' as string]: 'var(--acc-flare-line)',
        } as CSSProperties
      }
    >
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2rem] opacity-70 blur-3xl"
        style={{ background: 'radial-gradient(circle at 60% 30%, var(--accent-soft), transparent 65%)' }}
      />

      <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-[var(--plate)]/90 shadow-[0_34px_90px_-32px_var(--shadow-plate)]">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-flare/80" aria-hidden />
            <span className="h-1.5 w-1.5 rounded-full bg-gold/80" aria-hidden />
            <span className="h-1.5 w-1.5 rounded-full bg-mint/80" aria-hidden />
            <span className="ml-2 font-mono text-[0.54rem] uppercase tracking-[0.16em] text-secondary">shreyansi.system</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-flare">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-flare" aria-hidden /> live
          </span>
        </div>

        <div className="relative aspect-square w-full overflow-hidden">
          <div className="absolute inset-0 blueprint opacity-70" aria-hidden />
          <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-line-strong" aria-hidden />
          <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-line-strong" aria-hidden />
          <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-line-strong" aria-hidden />
          <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-line-strong" aria-hidden />
          <span className="pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 font-mono text-[0.46rem] uppercase tracking-[0.2em] text-secondary/70">
            fig. 001 — system map
          </span>

          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
            <circle
              cx="200"
              cy="200"
              r="148"
              fill="none"
              stroke="var(--line)"
              strokeWidth="1"
              strokeDasharray="3 7"
              className="animate-spin-slow"
              style={{ transformOrigin: '200px 200px' }}
            />
            <circle cx="200" cy="200" r="112" fill="none" stroke="var(--tint-08)" strokeWidth="1" />

            {[
              [100, 84],
              [300, 84],
              [100, 316],
              [300, 316],
            ].map(([x, y], index) => (
              <g key={index}>
                <line x1={x} y1={y} x2="200" y2="200" stroke="var(--tint-16)" strokeWidth="1" />
                <line
                  x1={x}
                  y1={y}
                  x2="200"
                  y2="200"
                  stroke="var(--flare-stroke)"
                  strokeWidth="1"
                  className="animate-dash"
                />
              </g>
            ))}

            {[
              [150, 142],
              [250, 142],
              [150, 258],
              [250, 258],
            ].map(([x, y], index) => (
              <rect
                key={index}
                x={x - 3}
                y={y - 3}
                width="6"
                height="6"
                fill="var(--plate)"
                stroke="var(--accent-line)"
                strokeWidth="1"
                transform={`rotate(45 ${x} ${y})`}
              />
            ))}

            <circle cx="200" cy="200" r="58" fill="var(--plate-2)" stroke="var(--line-strong)" strokeWidth="1" />
            <circle cx="200" cy="200" r="68" fill="none" stroke="var(--accent-line)" strokeWidth="1" strokeDasharray="1 9" />
          </svg>

          {layers.map((layer) => {
            const selected = layer.key === active;
            return (
              <button
                key={layer.key}
                type="button"
                onMouseEnter={() => setActive(layer.key)}
                onFocus={() => setActive(layer.key)}
                onClick={() => setActive(layer.key)}
                aria-pressed={selected}
                className={`absolute z-10 w-[42%] max-w-[168px] -translate-x-1/2 -translate-y-1/2 rounded-lg border p-2.5 text-left transition-all duration-300 sm:p-3 ${
                  selected
                    ? 'border-[color:var(--accent-line)] bg-[var(--plate-raised)] shadow-[0_12px_40px_-18px_var(--accent)]'
                    : 'border-line bg-[var(--plate-2)] hover:border-line-strong'
                }`}
                style={{ left: layer.left, top: layer.top }}
              >
                <span className={`font-mono text-[0.46rem] tracking-[0.16em] ${selected ? 'text-flare' : 'text-secondary'}`}>{layer.n}</span>
                <span className="mt-1 block font-display text-[0.78rem] font-semibold leading-none tracking-tight sm:text-[0.86rem]">
                  {layer.label}
                </span>
                <span className="mt-1.5 block font-mono text-[0.44rem] leading-snug text-secondary sm:text-[0.5rem]">{layer.short}</span>
              </button>
            );
          })}

          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full">
            <span className="serif-italic text-3xl leading-none text-fg sm:text-4xl">SA</span>
            <span className="mt-1 font-mono text-[0.42rem] uppercase tracking-[0.22em] text-flare sm:text-[0.46rem]">ai · fs</span>
          </div>
        </div>

        <div className="border-t border-line px-4 py-3.5 sm:px-5">
          <div className="flex items-center justify-between gap-3 font-mono text-[0.52rem] uppercase tracking-[0.14em]">
            <span className="text-flare">
              {current.n} / {current.label}
            </span>
            <span className="text-secondary">hover or tap a node</span>
          </div>
          <p className="mt-2 min-h-[2.6rem] text-[0.74rem] leading-relaxed text-fg/75">{current.detail}</p>
          <div className="mt-3 flex items-center gap-2 border-t border-line pt-3 font-mono text-[0.55rem] text-secondary">
            <span className="text-flare">$</span>
            <span>status</span>
            <span className="text-fg/80">building useful systems</span>
            <span className="animate-blink inline-block h-3 w-1.5 bg-flare" aria-hidden />
          </div>
        </div>
      </div>

      <div className="absolute -right-2 -top-3 hidden rotate-2 items-center gap-2 rounded-md border border-line-strong bg-bg px-3 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] shadow-[0_12px_28px_-14px_var(--shadow-plate)] sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden />
        RAG in production
      </div>
      <div className="absolute -bottom-3 -left-2 hidden -rotate-2 items-center gap-2 rounded-md border border-line-strong bg-bg px-3 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] shadow-[0_12px_28px_-14px_var(--shadow-plate)] sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-flare" aria-hidden />
        5+ years shipping
      </div>
    </div>
  );
}
