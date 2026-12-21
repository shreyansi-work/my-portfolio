import { Fragment } from 'react';
import type { DiagramStage } from '../data/projects';
import { accentMap, type Accent } from '../lib/accent';

/** Numbered pipeline + stage cards. Purely illustrative — never presented as a screenshot. */
export default function ProjectDiagram({ stages, accent }: { stages: DiagramStage[]; accent: Accent }) {
  const a = accentMap[accent];
  const cols = stages.length <= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-line bg-bg-2/70 p-4 sm:p-6"
      style={{ ['--accent' as string]: a.hex, ['--accent-soft' as string]: a.soft, ['--accent-line' as string]: a.line }}
    >
      <div className="absolute inset-0 blueprint opacity-50" aria-hidden />

      <div className="relative flex items-center justify-between gap-4">
        <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-secondary">Signal path</span>
        <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[var(--accent)]">{stages.length} stages</span>
      </div>

      <div className="relative mt-5 hidden items-center gap-2 lg:flex" aria-hidden>
        {stages.map((stage, index) => (
          <Fragment key={stage.title}>
            <span
              className={`grid h-6 w-6 shrink-0 rotate-45 place-items-center border bg-bg ${
                index === 0 ? 'border-[color:var(--accent-line)]' : 'border-line-strong'
              }`}
            >
              <span className={`-rotate-45 font-mono text-[0.5rem] ${index === 0 ? 'text-[var(--accent)]' : 'text-secondary'}`}>
                {index + 1}
              </span>
            </span>
            {index < stages.length - 1 && (
              <span className="h-px flex-1" style={{ background: 'linear-gradient(to right, var(--accent-line), var(--line))' }} />
            )}
          </Fragment>
        ))}
      </div>

      <ol className={`relative mt-5 grid gap-3 ${cols}`}>
        {stages.map((stage, index) => (
          <li
            key={stage.title}
            className="group relative flex flex-col rounded-xl border border-line bg-bg/80 p-4 transition-colors duration-300 hover:border-[color:var(--accent-line)]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[var(--accent)]">
                Step {String(index + 1).padStart(2, '0')}
              </span>
              <span className="h-1 w-1 rotate-45 bg-line-strong transition-colors group-hover:bg-[var(--accent)]" aria-hidden />
            </div>
            <h3 className="mt-2.5 text-base font-semibold tracking-tight">{stage.title}</h3>
            <ul className="mt-3 space-y-1.5">
              {stage.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.72rem] leading-snug text-secondary">
                  <span className="mt-[0.42rem] h-1 w-1 shrink-0 bg-[var(--accent)]/70" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            {stage.note && <p className="mt-3 border-t border-line pt-2 text-[0.64rem] leading-relaxed text-secondary/80">{stage.note}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
