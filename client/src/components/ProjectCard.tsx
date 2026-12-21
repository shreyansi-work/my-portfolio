import type { CSSProperties } from 'react';
import { accentMap } from '../lib/accent';
import { Link } from '../lib/router';
import type { Project } from '../data/projects';
import { ArrowUpRightIcon, GithubIcon, SparkIcon } from './Icons';
import ProjectCover from './ProjectCover';

type Props = {
  project: Project;
  number: number;
  size?: 'featured' | 'standard';
};

export default function ProjectCard({ project, number, size = 'standard' }: Props) {
  const accent = accentMap[project.accent];
  const vars = {
    '--accent': accent.hex,
    '--accent-soft': accent.soft,
    '--accent-line': accent.line,
  } as CSSProperties;

  const groupLabel =
    project.group === 'personal' ? 'Personal project' : project.group === 'ai' ? 'AI experiment' : project.category;

  return (
    <article
      style={vars}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1 hover:border-[color:var(--accent-line)] hover:shadow-[0_28px_90px_-48px_var(--accent)]"
    >
      <Link
        to={`/projects/${project.slug}`}
        className="absolute inset-0 z-[1] rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        aria-label={`View ${project.name} case study`}
      />

      <div className={`relative overflow-hidden border-b border-line ${size === 'featured' ? 'h-[250px] sm:h-[292px]' : 'h-[228px] sm:h-[244px]'}`}>
        <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]">
          <ProjectCover cover={project.cover} accent={project.accent} />
        </div>
      </div>

      <div className="relative flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-[0.52rem] uppercase tracking-[0.14em]">
          <span className="text-[var(--accent)]">Fig. {String(number).padStart(2, '0')}</span>
          <span className="h-2.5 w-px bg-line-strong" aria-hidden />
          <span className="text-fg/75">{groupLabel}</span>
          <span className="h-2.5 w-px bg-line-strong" aria-hidden />
          <span className="text-secondary">{project.company ?? project.kind.replace('-', ' ')}</span>
        </div>

        <div className="mt-3 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3
              className={`font-semibold tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)] ${
                size === 'featured' ? 'text-2xl sm:text-[1.8rem]' : 'text-[1.35rem] sm:text-2xl'
              }`}
            >
              {project.name}
            </h3>
            <p className="mt-1 text-[0.8rem] font-medium leading-snug text-secondary">{project.subtitle}</p>
          </div>
          <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-[0.4rem] border border-line text-secondary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-[color:var(--accent-line)] group-hover:text-[var(--accent)]">
            <ArrowUpRightIcon width={15} height={15} />
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-[0.82rem] leading-relaxed text-secondary">{project.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.tech.slice(0, 4).map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
          {project.tech.length > 4 && <li className="tag text-[var(--accent)]">+{project.tech.length - 4} more</li>}
        </ul>

        {project.links && project.links.length > 0 && (
          <div className="relative z-10 mt-4 flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[0.35rem] border border-line bg-bg/80 px-2.5 py-1.5 font-mono text-[0.54rem] uppercase tracking-[0.1em] text-fg/85 transition-colors hover:border-[color:var(--accent-line)] hover:text-[var(--accent)]"
              >
                {link.type === 'github' ? <GithubIcon width={12} height={12} /> : <SparkIcon width={11} height={11} />}
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="mt-0 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-secondary">Case study</span>
          <span className="inline-flex items-center gap-1 text-[0.72rem] font-semibold text-fg transition-colors group-hover:text-[var(--accent)]">
            Read case study <ArrowUpRightIcon width={12} height={12} />
          </span>
        </div>
      </div>
    </article>
  );
}
