import type { CSSProperties, ReactNode } from 'react';
import { getRelated, projects, type Project } from '../data/projects';
import { accentMap } from '../lib/accent';
import { Link } from '../lib/router';
import { usePageMeta } from '../lib/seo';
import ProjectCard from '../components/ProjectCard';
import ProjectCover from '../components/ProjectCover';
import ProjectDiagram from '../components/ProjectDiagram';
import Reveal from '../components/Reveal';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  GithubIcon,
  SparkIcon,
} from '../components/Icons';

const kindLabel: Record<Project['kind'], string> = {
  'ai-platform': 'Applied AI system',
  'ai-experiment': 'AI / ML experiment',
  'ai-integration': 'MCP integration',
  saas: 'SaaS platform',
  mobile: 'Mobile application',
  desktop: 'Desktop application',
  enterprise: 'Enterprise platform',
};

const groupLabel: Record<Project['group'], string> = {
  professional: 'Professional product',
  personal: 'Personal GitHub project',
  ai: 'AI project / experiment',
};

function StudyBlock({
  index,
  label,
  title,
  children,
  aside,
}: {
  index: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="border-t border-line py-14 sm:py-16 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.56rem] font-medium tracking-[0.18em] text-[var(--accent)]">{index}</span>
            <span className="h-px w-6 bg-line-strong" aria-hidden />
            <span className="eyebrow">{label}</span>
          </div>
          <h2 className="mt-4 font-display text-[1.85rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-[2.25rem]">
            {title}
          </h2>
          {aside && <div className="mt-5">{aside}</div>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export default function ProjectPage({ project }: { project: Project }) {
  const accent = accentMap[project.accent];
  const number = projects.findIndex((item) => item.slug === project.slug) + 1;
  const related = getRelated(project);
  const previous = projects[(number - 2 + projects.length) % projects.length];
  const next = projects[number % projects.length];

  usePageMeta(`${project.name} — ${project.subtitle}`, project.summary);

  const vars = {
    '--accent': accent.hex,
    '--accent-soft': accent.soft,
    '--accent-line': accent.line,
  } as CSSProperties;

  const meta = [
    ['Role', project.role],
    ['Context', project.company ?? groupLabel[project.group]],
    ['Period', project.period ?? 'Ongoing'],
    ['Type', kindLabel[project.kind]],
  ];

  return (
    <div style={vars} className="relative isolate">
      {/* Hero ------------------------------------------------------------ */}
      <header className="relative overflow-hidden pb-10 pt-28 sm:pb-12 sm:pt-32 lg:pt-36">
        <div
          aria-hidden
          className="absolute inset-0 -z-20 blueprint opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(680px circle at 82% 0%, var(--accent-soft), transparent 68%), radial-gradient(520px circle at 0% 60%, var(--glow-beam-soft), transparent 70%)',
          }}
        />

        <div className="container-x">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.56rem] uppercase tracking-[0.16em]">
            <Link
              to="/#work"
              className="group inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-[var(--accent)]"
            >
              <ChevronLeftIcon width={12} height={12} className="transition-transform group-hover:-translate-x-0.5" />
              All projects
            </Link>
            <span className="h-3 w-px bg-line-strong" aria-hidden />
            <span className="text-secondary/70">Case study {String(number).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
            <span className="ml-auto hidden rounded-[0.3rem] border border-[color:var(--accent-line)] bg-[var(--accent-soft)] px-2 py-1 text-[var(--accent)] sm:inline-block">
              {groupLabel[project.group]}
            </span>
          </nav>

          <div className="mt-9 grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-end lg:gap-14">
            <div className="min-w-0">
              <p className="flex items-center gap-3 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[var(--accent)]">
                <span className="h-px w-7 bg-[var(--accent)]" aria-hidden />
                {project.category}
              </p>
              <h1 className="animate-rise mt-5 font-display text-[clamp(2.9rem,7.4vw,6rem)] font-semibold leading-[0.86] tracking-[-0.06em]">
                {project.name}
              </h1>
              <p className="animate-rise mt-4 max-w-2xl text-lg font-medium leading-snug text-fg/85 sm:text-xl" style={{ animationDelay: '80ms' }}>
                {project.subtitle}
              </p>
              <p className="serif-italic mt-5 max-w-xl text-[1.3rem] leading-snug text-secondary sm:text-[1.55rem]">
                {project.tagline}
              </p>
            </div>

            <Reveal variant="right" delay={60}>
              <div className="rounded-2xl border border-line bg-panel p-5 shadow-[var(--shadow-card)] sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="plate">Dossier</p>
                  <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[var(--accent)]">
                    {kindLabel[project.kind]}
                  </span>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
                  {meta.map(([label, value]) => (
                    <div key={label} className="border-t border-line pt-3">
                      <dt className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-secondary">{label}</dt>
                      <dd className="mt-1.5 text-[0.8rem] font-medium leading-snug text-fg">{value}</dd>
                    </div>
                  ))}
                </dl>

                {project.links && project.links.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          link.type === 'live'
                            ? 'btn-primary px-4 py-2.5 text-[0.64rem]'
                            : 'btn-ghost px-4 py-2.5 text-[0.64rem]'
                        }
                      >
                        {link.type === 'github' ? <GithubIcon width={14} height={14} /> : <SparkIcon width={13} height={13} />}
                        {link.label}
                        <ArrowUpRightIcon width={12} height={12} />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="mt-5 border-t border-line pt-4 font-mono text-[0.52rem] leading-relaxed tracking-[0.06em] text-secondary">
                    {project.group === 'professional'
                      ? 'Private product — no public demo or repository is available.'
                      : 'No public link is available for this project.'}
                  </p>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      {/* Cover figure ---------------------------------------------------- */}
      <div className="container-x">
        <Reveal variant="scale">
          <figure className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
            <div className="relative min-h-[270px] overflow-hidden rounded-2xl border border-line-strong shadow-[0_34px_90px_-34px_var(--shadow-plate)] sm:min-h-[340px] lg:min-h-[400px]">
              <div className="absolute inset-0">
                <ProjectCover cover={project.cover} accent={project.accent} />
              </div>
            </div>

            <figcaption className="flex flex-col justify-between rounded-2xl border border-line bg-panel p-5 shadow-[var(--shadow-card)] sm:p-6">
              <div>
                <p className="plate">Figure {String(number).padStart(2, '0')}</p>
                <h2 className="mt-4 font-display text-[1.45rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[1.6rem]">
                  An original schematic, <span className="serif-italic text-[var(--accent)]">not a screenshot</span>.
                </h2>
                <p className="mt-3 text-[0.82rem] leading-relaxed text-secondary">
                  {project.group === 'professional'
                    ? 'The product interface and its data are private. This plate illustrates the system conceptually, using only what the case study describes.'
                    : 'This plate illustrates how the project fits together, using only the details described in the case study.'}
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-line pt-4">
                <div>
                  <dt className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-secondary">Subject</dt>
                  <dd className="mt-1 text-[0.78rem] font-medium leading-snug text-fg/90">{project.category}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-secondary">Plate</dt>
                  <dd className="mt-1 text-[0.78rem] font-medium leading-snug text-fg/90">
                    {String(number).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </dd>
                </div>
              </dl>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      {/* Case study body ------------------------------------------------- */}
      <div className="container-x mt-12">
        <StudyBlock index="01" label="Overview" title={<>The short version.</>}>
          <div className="max-w-2xl space-y-4 text-[0.95rem] leading-relaxed text-secondary sm:text-base">
            {project.overview.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? 'text-lg leading-relaxed text-fg/90 sm:text-xl' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2" aria-label="At a glance">
            {[
              ['Focus', kindLabel[project.kind]],
              ['Stack', project.tech.slice(0, 4).join(' · ')],
              ['Visibility', project.links?.length ? 'Public links available' : 'Private / internal'],
              ['Category', project.category],
            ].map(([label, value]) => (
              <li key={label} className="bg-panel p-4">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">{label}</p>
                <p className="mt-2 text-[0.8rem] font-medium leading-snug text-fg">{value}</p>
              </li>
            ))}
          </ul>
        </StudyBlock>

        <StudyBlock index="02" label="Problem & purpose" title={<>Why it needed to exist.</>}>
          <div className="relative rounded-2xl border border-line bg-bg-2/60 p-6 sm:p-8">
            <span className="absolute left-0 top-7 h-10 w-[3px] bg-[var(--accent)]" aria-hidden />
            <div className="space-y-4 text-[0.95rem] leading-relaxed text-secondary sm:text-base">
              {project.problem.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? 'text-fg/90' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </StudyBlock>

        <StudyBlock index="03" label="Capabilities" title={<>What it does.</>}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.features.map((feature, index) => (
              <li
                key={feature}
                className="group flex items-start gap-3 rounded-xl border border-line bg-panel p-4 transition-colors hover:border-[color:var(--accent-line)]"
              >
                <span className="mt-0.5 font-mono text-[0.52rem] tracking-[0.14em] text-[var(--accent)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-[0.84rem] leading-relaxed text-fg/85">{feature}</span>
              </li>
            ))}
          </ul>
        </StudyBlock>

        <StudyBlock index="04" label="Contributions" title={<>My part in it.</>}>
          <ul className="space-y-3">
            {project.contributions.map((item) => (
              <li key={item} className="flex items-start gap-3 border-b border-line pb-3 text-[0.9rem] leading-relaxed text-fg/85 last:border-0 last:pb-0">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[0.3rem] border border-[color:var(--accent-line)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <CheckIcon width={12} height={12} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </StudyBlock>

        {project.approach && (
          <StudyBlock index="05" label="Technical approach" title={<>How it is put together.</>}>
            <div className="max-w-2xl space-y-4 text-[0.95rem] leading-relaxed text-secondary sm:text-base">
              {project.approach.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? 'text-fg/90' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </StudyBlock>
        )}

        {project.architecture && (
          <StudyBlock index="06" label="Architecture" title={<>The system, drawn simply.</>}>
            <p className="mb-6 max-w-2xl text-[0.92rem] leading-relaxed text-secondary">{project.architecture.intro}</p>
            <ProjectDiagram stages={project.architecture.stages} accent={project.accent} />
            {project.architecture.caveat && (
              <p className="mt-4 flex items-start gap-2 font-mono text-[0.54rem] leading-relaxed tracking-[0.04em] text-secondary">
                <span className="mt-[0.42rem] h-1 w-1 shrink-0 rotate-45 bg-[var(--accent)]" aria-hidden />
                {project.architecture.caveat}
              </p>
            )}
          </StudyBlock>
        )}

        <StudyBlock index="07" label="Stack" title={<>Tools in play.</>}>
          <div className="grid gap-6 sm:grid-cols-2">
            {project.techGroups.map((group) => (
              <div key={group.label} className="border-t border-line pt-4">
                <p className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-[var(--accent)]">{group.label}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </StudyBlock>

        {project.notes && project.notes.length > 0 && (
          <StudyBlock index="08" label="Honest notes" title={<>What this page does not claim.</>}>
            <ul className="space-y-3 rounded-2xl border border-dashed border-line-strong bg-bg-2/50 p-6 sm:p-7">
              {project.notes.map((note) => (
                <li key={note} className="flex items-start gap-3 text-[0.86rem] leading-relaxed text-secondary">
                  <span className="mt-[0.5rem] h-1 w-1 shrink-0 rotate-45 bg-[var(--accent)]" aria-hidden />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </StudyBlock>
        )}
      </div>

      {/* Related --------------------------------------------------------- */}
      {related.length > 0 && (
        <section className="mt-10 border-t border-line bg-bg-2/30">
          <div className="container-x py-16 sm:py-20">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[0.6rem] font-medium tracking-[0.18em] text-[var(--accent)]">NEXT</span>
                    <span className="h-px w-12 bg-line-strong" aria-hidden />
                    <span className="eyebrow">Related case studies</span>
                  </div>
                  <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[0.98] tracking-[-0.05em] sm:text-[2.6rem]">
                    Keep reading the <span className="serif-italic text-[var(--accent)]">dossier</span>.
                  </h2>
                </div>
                <Link
                  to="/#work"
                  className="group inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-secondary transition-colors hover:text-[var(--accent)]"
                >
                  <ChevronLeftIcon width={12} height={12} className="transition-transform group-hover:-translate-x-0.5" />
                  Back to all projects
                </Link>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 80}>
                  <ProjectCard project={item} number={projects.findIndex((entry) => entry.slug === item.slug) + 1} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Prev / next + back --------------------------------------------- */}
      <div className="container-x py-14 sm:py-16">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            to={`/projects/${previous.slug}`}
            className="group rounded-2xl border border-line bg-panel p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[color:var(--accent-line)]"
          >
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">Previous case study</span>
            <span className="mt-2 flex items-center gap-2 font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-[var(--accent)]">
              <ChevronLeftIcon width={15} height={15} className="text-secondary transition-transform group-hover:-translate-x-0.5" />
              {previous.name}
            </span>
          </Link>
          <Link
            to={`/projects/${next.slug}`}
            className="group rounded-2xl border border-line bg-panel p-5 text-right shadow-[var(--shadow-card)] transition-colors hover:border-[color:var(--accent-line)]"
          >
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-secondary">Next case study</span>
            <span className="mt-2 flex items-center justify-end gap-2 font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-[var(--accent)]">
              {next.name}
              <ArrowRightIcon width={15} height={15} className="text-secondary transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line-strong bg-bg-2/70 p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-[var(--accent)]">End of case study</p>
            <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-secondary">
              Want the full picture? Browse every project, or get in touch about this kind of work.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/#work" className="btn-ghost px-4 py-2.5 text-[0.64rem]">
              <ChevronLeftIcon width={13} height={13} /> Back to projects
            </Link>
            <Link to="/#contact" className="btn-primary px-4 py-2.5 text-[0.64rem]">
              Get in touch <ArrowRightIcon width={13} height={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
