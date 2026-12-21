import type { CSSProperties, ReactNode } from 'react';
import { accentMap, type Accent } from '../lib/accent';
import type { CoverKey } from '../data/projects';

function vars(accent: Accent) {
  const a = accentMap[accent];
  return {
    '--accent': a.hex,
    '--accent-soft': a.soft,
    '--accent-line': a.line,
  } as CSSProperties;
}

function Frame({ children, accent, label }: { children: ReactNode; accent: Accent; label: string }) {
  return (
    <div
      style={vars(accent)}
      className="relative h-full w-full overflow-hidden bg-[var(--plate)] text-fg"
      role="img"
      aria-label={`${label} — original illustrative cover`}
    >
      <div className="absolute inset-0 blueprint opacity-70" aria-hidden />
      <div
        aria-hidden
        className="absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent-soft), transparent 70%)' }}
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full opacity-70 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent-soft), transparent 70%)' }}
      />
      <span className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-fg/25" aria-hidden />
      <span className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-fg/25" aria-hidden />
      <div className="relative h-full w-full">{children}</div>
    </div>
  );
}

function Dot() {
  return <span className="inline-block h-1 w-1 rounded-full bg-[var(--accent)]" aria-hidden />;
}

function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-[0.25rem] border border-[color:var(--accent-line)] bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[0.46rem] uppercase tracking-[0.1em] text-[var(--accent)]">
      {children}
    </span>
  );
}

function CoverNarad() {
  return (
    <div className="flex h-full flex-col gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>narad / retrieval</span>
        <Pill>grounded</Pill>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[0.82fr_1.18fr] gap-2.5">
        <div className="flex flex-col gap-1.5">
          {['risk-policy.pdf', 'vendor-security.docx', 'compliance.pdf'].map((file) => (
            <div key={file} className="flex items-center gap-1.5 rounded-[0.35rem] border border-line bg-bg/70 px-2 py-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-[0.2rem] bg-[var(--accent-soft)] font-mono text-[0.4rem] text-[var(--accent)]">D</span>
              <span className="truncate font-mono text-[0.46rem] text-fg/75">{file}</span>
            </div>
          ))}
          <div className="mt-auto rounded-[0.35rem] border border-[color:var(--accent-line)] bg-[var(--accent-soft)] p-2">
            <p className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-[var(--accent)]">pgvector index</p>
            <div className="mt-1.5 grid grid-cols-6 gap-1">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="h-1 w-1 rounded-full"
                  style={{
                    background: i % 5 === 0 || i === 7 ? 'var(--accent)' : 'var(--tint-16)',
                    opacity: i % 3 === 0 ? 0.9 : 0.5,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-col rounded-lg border border-line bg-bg/80 p-2.5">
          <div className="flex items-center justify-between">
            <span className="font-display text-[0.62rem] font-semibold">Policy assistant</span>
            <span className="inline-flex items-center gap-1 font-mono text-[0.4rem] uppercase tracking-[0.1em] text-[var(--accent)]">
              <Dot /> cited
            </span>
          </div>
          <div className="mt-2 ml-auto w-[82%] rounded-[0.45rem] rounded-tr-sm border border-line bg-panel-2 px-2 py-1.5 text-[0.5rem] leading-relaxed text-fg/80">
            What does the vendor policy say about data retention?
          </div>
          <div className="mt-1.5 w-[94%] rounded-[0.45rem] rounded-tl-sm border border-line bg-panel px-2 py-1.5">
            <p className="text-[0.5rem] leading-relaxed text-fg/75">
              Vendors must retain audit records for the agreed period and delete customer data after contract close.
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {['Policy §4.2', 'Data handling', 'p.12'].map((source) => (
                <span key={source} className="rounded-[0.2rem] border border-[color:var(--accent-line)] px-1 py-0.5 font-mono text-[0.38rem] text-[var(--accent)]">
                  {source}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-auto flex items-center gap-1 rounded-[0.35rem] border border-line bg-panel px-2 py-1.5 font-mono text-[0.42rem] text-secondary">
            Ask about a policy…
            <span className="ml-auto grid h-3 w-3 place-items-center rounded-[0.2rem] bg-[var(--accent)] text-[0.42rem] text-ink">↑</span>
          </div>
        </div>
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Illustration · not a product screenshot</p>
    </div>
  );
}

function CoverFinlens() {
  const candles = [
    [26, 30, 18, 24, 14],
    [24, 34, 22, 28, 22],
    [28, 40, 26, 34, 30],
    [34, 38, 20, 24, 20],
    [24, 30, 12, 16, 10],
    [16, 26, 14, 22, 28],
    [22, 36, 20, 32, 42],
    [32, 44, 28, 38, 52],
  ];
  return (
    <div className="flex h-full flex-col gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>finlens / evidence</span>
        <Pill>page-level</Pill>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.15fr_0.85fr] gap-2.5">
        <div className="flex min-h-0 flex-col rounded-lg border border-line bg-bg/80 p-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.44rem] uppercase tracking-[0.12em] text-secondary">Synthetic sample</span>
            <span className="font-mono text-[0.44rem] text-[var(--accent)]">Q4 · FY</span>
          </div>
          <svg viewBox="0 0 160 58" className="mt-1 min-h-0 w-full flex-1" aria-hidden preserveAspectRatio="none">
            {[10, 22, 34, 46].map((y) => (
              <line key={y} x1="0" x2="160" y1={y} y2={y} stroke="var(--tint-08)" strokeWidth="0.6" />
            ))}
            {candles.map(([x, top, bottom, open, close], i) => {
              const up = close >= open;
              const color = up ? 'var(--accent)' : 'var(--flare)';
              const bodyTop = 58 - Math.max(open, close);
              const bodyBottom = 58 - Math.min(open, close);
              return (
                <g key={i}>
                  <line x1={x} x2={x} y1={58 - top} y2={58 - bottom} stroke={color} strokeWidth="0.9" opacity="0.7" />
                  <rect x={x - 3} y={bodyTop} width="6" height={Math.max(bodyBottom - bodyTop, 1.6)} rx="0.6" fill={color} opacity="0.85" />
                </g>
              );
            })}
          </svg>
          <p className="mt-1 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-secondary">Figures are synthetic · not real filings</p>
        </div>

        <div className="flex flex-col gap-1.5">
          {[
            ['Cited passage', 'Annual report · p.42'],
            ['SQL figure', 'Quarterly results'],
            ['Evidence check', 'Supported'],
          ].map(([title, sub], i) => (
            <div
              key={title}
              className={`rounded-[0.4rem] border px-2 py-1.5 ${i === 2 ? 'border-[color:var(--accent-line)] bg-[var(--accent-soft)]' : 'border-line bg-bg/70'}`}
            >
              <p className="font-mono text-[0.42rem] uppercase tracking-[0.1em] text-[var(--accent)]">{title}</p>
              <p className="mt-0.5 text-[0.46rem] text-fg/70">{sub}</p>
            </div>
          ))}
          <div className="mt-auto rounded-[0.4rem] border border-dashed border-line-strong px-2 py-1.5 text-center font-mono text-[0.4rem] uppercase tracking-[0.1em] text-secondary">
            abstains if evidence is missing
          </div>
        </div>
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Architecture illustration · synthetic data</p>
    </div>
  );
}

function CoverDeepResearch() {
  const stages = [
    ['01', 'Topic', 'User question'],
    ['02', 'Search', 'Tavily sources'],
    ['03', 'Compare', 'Evidence'],
    ['04', 'Report', 'Cited output'],
  ];
  return (
    <div className="flex h-full flex-col justify-between gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>deepresearch / pipeline</span>
        <Pill>MCP</Pill>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-4 items-center gap-1.5">
        {stages.map(([num, title, sub], i) => (
          <div key={num} className="relative flex h-full flex-col justify-center">
            <div
              className={`rounded-lg border p-2.5 ${
                i === 0 ? 'border-[color:var(--accent-line)] bg-[var(--accent-soft)]' : 'border-line bg-bg/75'
              }`}
            >
              <span className="font-mono text-[0.42rem] tracking-[0.12em] text-[var(--accent)]">{num}</span>
              <p className="mt-1 font-display text-[0.68rem] font-semibold leading-tight">{title}</p>
              <p className="mt-0.5 text-[0.44rem] leading-snug text-secondary">{sub}</p>
            </div>
            {i < stages.length - 1 && (
              <span className="absolute -right-1.5 top-1/2 z-10 -translate-y-1/2 font-mono text-[0.6rem] text-[var(--accent)]" aria-hidden>
                →
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-1.5 font-mono text-[0.42rem] uppercase tracking-[0.1em] text-secondary">
        {[
          ['LangGraph', 'fixed pipeline'],
          ['SSE', 'live progress'],
          ['PostgreSQL', 'resume state'],
        ].map(([label, sub]) => (
          <div key={label} className="rounded-[0.35rem] border border-line bg-bg/60 px-2 py-1.5">
            <p className="text-fg/80">{label}</p>
            <p className="mt-0.5 text-[0.38rem] tracking-[0.08em] text-secondary">{sub}</p>
          </div>
        ))}
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Prepared for deployment · not yet live</p>
    </div>
  );
}

function CoverMcp() {
  const tools = [
    ['Tool 01', 'Read records'],
    ['Tool 02', 'Update status'],
    ['Tool 03', 'List items'],
    ['Tool 04', 'Create entry'],
  ];
  return (
    <div className="flex h-full flex-col gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>claude / mcp bridge</span>
        <Pill>tools</Pill>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[0.8fr_1.2fr] items-stretch gap-2.5">
        <div className="flex flex-col justify-between gap-1.5">
          <div className="rounded-lg border border-[color:var(--accent-line)] bg-[var(--accent-soft)] p-2.5">
            <p className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-[var(--accent)]">MCP client</p>
            <p className="mt-1 font-display text-[0.72rem] font-semibold">Claude</p>
            <p className="mt-0.5 text-[0.45rem] text-secondary">discovers &amp; invokes tools</p>
          </div>
          <div className="flex items-center justify-center gap-1 font-mono text-[0.42rem] text-[var(--accent)]">
            <span className="h-px flex-1 bg-[color:var(--accent-line)]" aria-hidden />
            MCP
            <span className="h-px flex-1 bg-[color:var(--accent-line)]" aria-hidden />
          </div>
          <div className="rounded-lg border border-line bg-bg/75 p-2.5">
            <p className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-secondary">MCP server</p>
            <p className="mt-1 text-[0.46rem] leading-relaxed text-fg/75">Exposes existing production REST endpoints as callable tools.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {tools.map(([label, name]) => (
            <div key={label} className="flex flex-col justify-center rounded-lg border border-line bg-bg/70 px-2 py-1.5">
              <span className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-[var(--accent)]">{label}</span>
              <span className="mt-0.5 text-[0.48rem] font-medium text-fg/80">{name}</span>
            </div>
          ))}
          <div className="col-span-2 flex items-center justify-between rounded-lg border border-line-strong bg-bg/85 px-2.5 py-1.5">
            <span className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-secondary">Production APIs</span>
            <span className="font-mono text-[0.42rem] text-[var(--accent)]">existing backend</span>
          </div>
        </div>
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Integration illustration · API-backed responses</p>
    </div>
  );
}

function CoverPaid() {
  return (
    <div className="flex h-full flex-col gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>paid / operations</span>
        <Pill>real-time</Pill>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[0.34fr_0.66fr] gap-2">
        <div className="flex flex-col gap-1 rounded-lg border border-line bg-bg/75 p-2">
          {['Overview', 'Payments', 'Subscriptions', 'Inventory', 'POS'].map((item, i) => (
            <span
              key={item}
              className={`rounded-[0.25rem] px-1.5 py-1 font-mono text-[0.44rem] ${
                i === 1 ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'text-secondary'
              }`}
            >
              {item}
            </span>
          ))}
          <span className="mt-auto font-mono text-[0.38rem] uppercase tracking-[0.12em] text-secondary/70">SaaS console</span>
        </div>
        <div className="grid min-h-0 grid-cols-2 grid-rows-2 gap-1.5">
          <div className="flex flex-col rounded-lg border border-line bg-bg/70 p-2">
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.1em] text-secondary">Revenue</span>
            <svg viewBox="0 0 100 30" className="mt-1 w-full flex-1" aria-hidden preserveAspectRatio="none">
              <path d="M0 26 L14 22 L28 24 L42 15 L56 18 L70 9 L84 12 L100 4 V30 H0 Z" fill="var(--accent-soft)" />
              <path d="M0 26 L14 22 L28 24 L42 15 L56 18 L70 9 L84 12 L100 4" fill="none" stroke="var(--accent)" strokeWidth="1.3" />
            </svg>
          </div>
          <div className="flex flex-col rounded-lg border border-line bg-bg/70 p-2">
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.1em] text-secondary">Subscriptions</span>
            <div className="mt-auto flex items-end gap-1">
              {[35, 58, 44, 70, 52, 84, 64].map((h, i) => (
                <span
                  key={i}
                  className="w-full rounded-sm"
                  style={{ height: `${h * 0.5}px`, background: i === 5 ? 'var(--accent)' : 'var(--tint-16)' }}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-line bg-bg/70 p-2">
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.1em] text-secondary">POS terminal</span>
            <p className="font-display text-[0.7rem] font-semibold">Payment ready</p>
            <div className="grid grid-cols-4 gap-0.5">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className="h-1 rounded-sm" style={{ background: i < 6 ? 'var(--accent)' : 'var(--tint-16)' }} />
              ))}
            </div>
          </div>
          <div className="flex flex-col rounded-lg border border-line bg-bg/70 p-2">
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.1em] text-secondary">Inventory</span>
            <div className="mt-auto space-y-1.5">
              {[80, 54, 66].map((w) => (
                <div key={w} className="h-1 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${w}%` }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Illustration · not a product screenshot</p>
    </div>
  );
}

function CoverRealtime() {
  const bars = [32, 58, 44, 78, 52, 90, 66, 38, 72, 48, 84, 56, 68, 40, 76, 50, 88, 60, 46, 70];
  return (
    <div className="flex h-full flex-col gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>real-time / event stream</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[color:var(--accent-line)] bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-[var(--accent)]">
          <span className="h-1 w-1 animate-pulse rounded-full bg-[var(--accent)]" /> live
        </span>
      </div>
      <div className="flex min-h-0 flex-1 items-end gap-[3px] rounded-lg border border-line bg-bg/75 px-2.5 pb-2 pt-4">
        {bars.map((h, i) => (
          <span
            key={i}
            className="w-full origin-bottom rounded-sm"
            style={{
              height: `${h}%`,
              background: i % 4 === 1 ? 'var(--accent)' : 'var(--tint-20)',
              animation: `pulse-soft ${2.2 + (i % 5) * 0.45}s ease-in-out ${i * 0.08}s infinite`,
            }}
          />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[
          ['Poll', 'live answers'],
          ['Reactions', 'audience signals'],
          ['Display wall', 'large-screen view'],
        ].map(([title, sub]) => (
          <div key={title} className="rounded-[0.4rem] border border-line bg-bg/60 px-2 py-1.5">
            <p className="font-mono text-[0.42rem] uppercase tracking-[0.1em] text-[var(--accent)]">{title}</p>
            <p className="mt-0.5 text-[0.44rem] text-secondary">{sub}</p>
          </div>
        ))}
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Illustration · not a product screenshot</p>
    </div>
  );
}

function CoverMabel() {
  return (
    <div className="flex h-full items-center justify-center p-3.5 sm:p-4">
      <div className="flex h-full w-full items-center justify-center gap-3">
        <div className="relative flex h-[88%] w-[34%] max-w-[150px] flex-col rounded-[1.1rem] border border-line-strong bg-[var(--plate-2)] p-1.5 shadow-[0_18px_44px_-20px_var(--shadow-plate)]">
          <span className="mx-auto h-1 w-6 rounded-full bg-line-strong" aria-hidden />
          <div className="mt-1.5 flex min-h-0 flex-1 flex-col rounded-[0.75rem] border border-line bg-bg p-2">
            <div className="flex items-center justify-between">
              <span className="font-display text-[0.6rem] font-semibold">Mabel</span>
              <span className="font-mono text-[0.38rem] text-secondary">2 items</span>
            </div>
            <div className="mt-1.5 flex gap-1">
              {['All', 'Bowls', 'Drinks'].map((chip, i) => (
                <span
                  key={chip}
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[0.34rem] ${
                    i === 0 ? 'bg-[var(--accent)] text-ink' : 'border border-line text-secondary'
                  }`}
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="mt-1.5 space-y-1">
              {[0, 1].map((item) => (
                <div key={item} className="flex items-center gap-1.5 rounded-[0.35rem] border border-line p-1">
                  <span
                    className="h-5 w-5 shrink-0 rounded-[0.3rem]"
                    style={{
                      background:
                        item === 0
                          ? 'linear-gradient(135deg, var(--accent), var(--acc-beam-line))'
                          : 'linear-gradient(135deg, var(--flare), var(--acc-gold-line))',
                      opacity: 0.6,
                    }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block h-1 w-9 rounded-full bg-line-strong" />
                    <span className="mt-1 block h-0.5 w-6 rounded-full bg-line" />
                  </span>
                  <span className="grid h-3 w-3 place-items-center rounded-full bg-[var(--accent-soft)] font-mono text-[0.36rem] text-[var(--accent)]">
                    +
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-auto rounded-[0.3rem] bg-[var(--accent)] py-1 text-center font-mono text-[0.38rem] font-semibold text-ink">
              Checkout
            </div>
          </div>
        </div>

        <div className="flex w-[44%] max-w-[190px] flex-col gap-1.5">
          <div className="rounded-lg rounded-bl-sm border border-line bg-bg/80 p-2">
            <p className="font-mono text-[0.38rem] uppercase tracking-[0.1em] text-[var(--accent)]">Mabel support</p>
            <p className="mt-1 text-[0.46rem] leading-relaxed text-fg/75">Your order is being prepared.</p>
          </div>
          <div className="ml-auto w-[88%] rounded-lg rounded-br-sm border border-line bg-panel-2 p-2">
            <p className="text-[0.46rem] leading-relaxed text-fg/75">Thanks! See you at pickup.</p>
          </div>
          <div className="inline-flex items-center gap-1 self-start rounded-full border border-[color:var(--accent-line)] bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[0.36rem] text-[var(--accent)]">
            <span className="h-1 w-1 rounded-full bg-[var(--accent)]" /> live chat · push
          </div>
          <div className="mt-1 rounded-lg border border-line bg-bg/70 p-2">
            <p className="font-mono text-[0.38rem] uppercase tracking-[0.1em] text-secondary">Stack</p>
            <p className="mt-1 text-[0.44rem] leading-relaxed text-fg/70">React Native · NestJS · Stripe · Socket.IO</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CoverBigdesk() {
  return (
    <div className="flex h-full flex-col gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>bigdesk / workspace</span>
        <Pill>desktop</Pill>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-2">
        {[0, 1].map((screen) => (
          <div key={screen} className="relative flex flex-col overflow-hidden rounded-lg border border-line bg-bg/75">
            <div className="flex items-center gap-1 border-b border-line px-2 py-1.5">
              <span className="h-1 w-1 rounded-full bg-[var(--flare)]/70" />
              <span className="h-1 w-1 rounded-full bg-gold/70" />
              <span className="h-1 w-1 rounded-full bg-[var(--accent)]/70" />
              <span className="ml-1 font-mono text-[0.36rem] uppercase tracking-[0.1em] text-secondary">monitor 0{screen + 1}</span>
            </div>
            <div className="flex flex-1 flex-col gap-1.5 p-2">
              <span className="h-1.5 w-[55%] rounded-full bg-line-strong" />
              <span className="h-1 w-[80%] rounded-full bg-line" />
              <div className="grid flex-1 grid-cols-3 gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="rounded-[0.2rem] border border-line"
                    style={{ background: i === screen ? 'var(--accent-soft)' : 'transparent' }}
                  />
                ))}
              </div>
            </div>
            <span className="absolute bottom-1.5 right-1.5 h-1 w-1 rounded-full bg-[var(--accent)]" aria-hidden />
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-line bg-bg/75 p-2.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-secondary">Activity timeline</span>
          <span className="font-mono text-[0.4rem] text-[var(--accent)]">sync</span>
        </div>
        <div className="mt-2 flex items-end gap-1">
          {[42, 68, 54, 88, 62, 74, 46, 80, 58, 92, 64, 50, 76, 60, 84, 48].map((h, i) => (
            <span
              key={i}
              className="w-full rounded-sm"
              style={{ height: `${h * 0.28}px`, background: i % 4 === 2 ? 'var(--accent)' : 'var(--tint-16)' }}
            />
          ))}
        </div>
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Illustration · not a product screenshot</p>
    </div>
  );
}

function CoverSotira() {
  return (
    <div className="flex h-full flex-col gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>sotira / ledger</span>
        <Pill>finance</Pill>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.2fr_0.8fr] gap-2">
        <div className="flex min-h-0 flex-col rounded-lg border border-line bg-bg/75 p-2.5">
          <span className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-secondary">Business operations</span>
          <div className="mt-1.5 flex-1 space-y-1.5">
            {[
              ['Seller settlement', '92%'],
              ['Reseller payout', '74%'],
              ['Operating balance', '61%'],
              ['Pending invoices', '38%'],
            ].map(([label, w]) => (
              <div key={label}>
                <div className="flex justify-between font-mono text-[0.4rem] text-secondary">
                  <span>{label}</span>
                  <span className="text-fg/45">••••</span>
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: w }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-1 flex-col rounded-lg border border-line bg-bg/75 p-2.5">
            <span className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-secondary">Overview</span>
            <svg viewBox="0 0 100 46" className="mt-1 w-full flex-1" aria-hidden preserveAspectRatio="none">
              <path d="M0 38 L16 32 L32 34 L48 22 L64 26 L80 12 L100 16 V46 H0 Z" fill="var(--accent-soft)" />
              <path d="M0 38 L16 32 L32 34 L48 22 L64 26 L80 12 L100 16" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
            </svg>
          </div>
          <div className="rounded-lg border border-line bg-bg/75 px-2.5 py-2">
            <p className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-[var(--accent)]">One workspace</p>
            <p className="mt-0.5 text-[0.44rem] text-secondary">Sellers · Resellers</p>
          </div>
        </div>
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Illustration · not a product screenshot</p>
    </div>
  );
}

function CoverGiftCity() {
  const services = [
    ['Power', 78],
    ['District cooling', 64],
    ['Water', 82],
    ['Sewerage', 58],
    ['Waste management', 70],
  ];
  return (
    <div className="flex h-full flex-col gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>gift city / utilities</span>
        <Pill>unified billing</Pill>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-1.5 sm:grid-cols-3">
        {services.map(([name, value], i) => (
          <div
            key={name}
            className={`flex flex-col justify-between rounded-lg border p-2.5 ${
              i === 0 ? 'border-[color:var(--accent-line)] bg-[var(--accent-soft)]' : 'border-line bg-bg/70'
            }`}
          >
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.1em] text-secondary">{name}</span>
            <div className="mt-2">
              <div className="flex items-end justify-between">
                <span className="font-display text-[0.7rem] font-semibold leading-none text-fg/85">Consumer</span>
                <span className="font-mono text-[0.4rem] text-[var(--accent)]">{value}%</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${value}%` }} />
              </div>
            </div>
          </div>
        ))}
        <div className="flex flex-col justify-center rounded-lg border border-dashed border-line-strong bg-bg/60 p-2.5">
          <span className="font-mono text-[0.4rem] uppercase tracking-[0.1em] text-[var(--accent)]">One consumer view</span>
          <span className="mt-1 text-[0.44rem] leading-snug text-secondary">Billing across every service category.</span>
        </div>
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Illustration · not a product screenshot</p>
    </div>
  );
}

function CoverStoragedna() {
  return (
    <div className="flex h-full flex-col gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>storagedna / records</span>
        <Pill>enterprise</Pill>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[0.95fr_1.05fr] gap-2.5">
        <div className="flex flex-col items-center justify-center rounded-lg border border-line bg-bg/75 p-2.5">
          {[0, 1, 2, 3].map((layer) => (
            <div key={layer} className="flex w-[78%] flex-col items-center">
              <span
                className="h-3 w-full rounded-[50%] border border-[color:var(--accent-line)]"
                style={{ background: layer === 0 ? 'var(--accent-soft)' : 'var(--tint-05)' }}
              />
              <span
                className="-mt-1 h-5 w-full border-x border-line"
                style={{ background: layer === 0 ? 'var(--accent-soft)' : 'var(--tint-03)' }}
              />
            </div>
          ))}
          <span className="mt-1 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-secondary">storage tiers</span>
        </div>
        <div className="flex flex-col gap-1.5">
          {['Organizational records', 'Large digital volumes', 'Search & management', 'Responsive interface'].map((row, i) => (
            <div
              key={row}
              className={`flex items-center justify-between rounded-[0.4rem] border px-2 py-1.5 ${
                i === 0 ? 'border-[color:var(--accent-line)] bg-[var(--accent-soft)]' : 'border-line bg-bg/70'
              }`}
            >
              <span className="font-mono text-[0.44rem] text-fg/75">{row}</span>
              <span className="h-1 w-6 rounded-full" style={{ background: i === 0 ? 'var(--accent)' : 'var(--tint-18)' }} />
            </div>
          ))}
          <div className="mt-auto rounded-[0.4rem] border border-dashed border-line-strong px-2 py-1.5 text-center font-mono text-[0.4rem] uppercase tracking-[0.1em] text-secondary">
            secure · maintainable frontend
          </div>
        </div>
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Illustration · not a product screenshot</p>
    </div>
  );
}

function CoverFood() {
  return (
    <div className="flex h-full flex-col gap-2 p-3.5 sm:p-4">
      <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">
        <span>food analyzer / scan</span>
        <Pill>proof of concept</Pill>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[0.95fr_1.05fr] items-center gap-3">
        <div className="relative mx-auto aspect-square h-full max-h-[170px] w-full max-w-[170px]">
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <div className="absolute inset-[8%] rounded-full border border-line-strong bg-[var(--plate-2)]" />
            <div className="absolute inset-[22%] rounded-full border border-line bg-[var(--accent-soft)]" />
            <div className="absolute inset-[38%] rounded-full border border-[color:var(--accent-line)]" />
            <span
              className="animate-scan absolute inset-x-[6%] -top-1/2 h-1/2"
              style={{ background: 'linear-gradient(to bottom, transparent, var(--accent-soft), transparent)' }}
              aria-hidden
            />
          </div>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-[var(--accent)]">
            analyzing
          </span>
          <span className="absolute right-[6%] top-[18%] h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden />
        </div>
        <div className="flex flex-col gap-1.5">
          {[
            ['Recognition', 'Food items'],
            ['Estimate', 'Calories & nutrition'],
            ['Classification', 'Veg · Non-veg · Vegan'],
          ].map(([label, value], i) => (
            <div key={label} className={`rounded-[0.4rem] border px-2.5 py-2 ${i === 0 ? 'border-[color:var(--accent-line)] bg-[var(--accent-soft)]' : 'border-line bg-bg/70'}`}>
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.12em] text-[var(--accent)]">{label}</p>
              <p className="mt-0.5 text-[0.5rem] text-fg/80">{value}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-secondary/80">Concept illustration · images are generic</p>
    </div>
  );
}

export default function ProjectCover({ cover, accent }: { cover: CoverKey; accent: Accent }) {
  const labels: Record<CoverKey, string> = {
    narad: 'Document retrieval and cited answer schematic',
    paid: 'SaaS operations dashboard schematic',
    mabel: 'Food ordering mobile app schematic',
    realtime: 'Live event stream schematic',
    bigdesk: 'Dual-monitor desktop tracking schematic',
    sotira: 'Financial management ledger schematic',
    giftcity: 'Multi-service utility billing schematic',
    storagedna: 'Enterprise storage layered schematic',
    finlens: 'Financial RAG evidence and chart schematic',
    deepresearch: 'Multi-stage research pipeline schematic',
    food: 'Food image analysis schematic',
    mcp: 'Claude MCP tool integration schematic',
  };

  return (
    <Frame accent={accent} label={labels[cover]}>
      {cover === 'narad' && <CoverNarad />}
      {cover === 'paid' && <CoverPaid />}
      {cover === 'mabel' && <CoverMabel />}
      {cover === 'realtime' && <CoverRealtime />}
      {cover === 'bigdesk' && <CoverBigdesk />}
      {cover === 'sotira' && <CoverSotira />}
      {cover === 'giftcity' && <CoverGiftCity />}
      {cover === 'storagedna' && <CoverStoragedna />}
      {cover === 'finlens' && <CoverFinlens />}
      {cover === 'deepresearch' && <CoverDeepResearch />}
      {cover === 'food' && <CoverFood />}
      {cover === 'mcp' && <CoverMcp />}
    </Frame>
  );
}
