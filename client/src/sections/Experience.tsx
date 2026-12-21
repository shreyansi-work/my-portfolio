import { jobs } from '../data/experience';
import { Link } from '../lib/router';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import { ArrowUpRightIcon, BriefcaseIcon, ChevronDownIcon, MapPinIcon } from '../components/Icons';

function Highlight({ text }: { text: string }) {
  return (
    <li className="flex gap-3 text-[0.82rem] leading-relaxed text-secondary">
      <span className="mt-[0.55rem] h-1 w-1 shrink-0 rotate-45 bg-flare" aria-hidden />
      <span>{text}</span>
    </li>
  );
}

export default function Experience() {
  return (
    <SectionHead
      id="journey"
      index="05"
      eyebrow="Experience"
      title={
        <>
          A timeline of <span className="serif-italic text-flare">shipping</span>.
        </>
      }
      description="Two product teams, one through-line: owning features from the API contract to the screen and through to production."
    >
      <div className="relative">
        <div aria-hidden className="absolute bottom-4 left-[5px] top-3 w-px bg-gradient-to-b from-flare/70 via-line to-beam/50" />

        <ol className="space-y-8 sm:space-y-10">
          {jobs.map((job, index) => (
            <li key={job.company} className="relative pl-7 sm:pl-10">
              <span
                aria-hidden
                className={`absolute left-0 top-8 grid h-[11px] w-[11px] place-items-center rounded-full border ${
                  job.current ? 'border-flare bg-bg' : 'border-line-strong bg-bg'
                }`}
              >
                {job.current && <span className="h-1.5 w-1.5 rounded-full bg-flare" />}
              </span>

              <Reveal delay={index * 90}>
                <article className="group relative overflow-hidden rounded-2xl border border-line bg-panel p-6 shadow-[var(--shadow-card)] transition-colors hover:border-accent/40 sm:p-8">
                  <div
                    aria-hidden
                    className="absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
                    style={{ background: 'radial-gradient(circle, var(--flare-soft), transparent 70%)' }}
                  />

                  <div className="relative flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-secondary">
                      <BriefcaseIcon width={13} height={13} className="text-flare" />
                      {job.period}
                    </span>
                    {job.current ? (
                      <span className="inline-flex items-center gap-1.5 rounded-[0.3rem] border border-flare/30 bg-flare/10 px-2 py-1 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-flare">
                        <span className="h-1 w-1 rounded-full bg-flare" aria-hidden /> current
                      </span>
                    ) : (
                      <span className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-secondary">completed</span>
                    )}
                  </div>

                  <div className="relative mt-4 grid gap-7 lg:grid-cols-[0.37fr_0.63fr] lg:gap-12">
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-4xl font-semibold leading-none tracking-[-0.05em] text-flare sm:text-5xl">
                          {job.start}
                        </span>
                        <span className="h-px w-5 bg-line-strong" aria-hidden />
                        <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-secondary">{job.end}</span>
                      </div>
                      <h3 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
                      <p className="mt-1 text-sm font-medium text-flare">{job.company}</p>
                      <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-secondary">
                        <MapPinIcon width={11} height={11} /> {job.location}
                      </p>
                      <p className="mt-4 text-[0.8rem] leading-relaxed text-secondary">{job.summary}</p>

                      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
                        {job.stack.map((tech) => (
                          <li key={tech} className="tag">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <ul className="space-y-3">
                        {job.highlights.slice(0, 3).map((highlight) => (
                          <Highlight key={highlight} text={highlight} />
                        ))}
                      </ul>

                      {job.highlights.length > 3 && (
                        <details className="group/details mt-4 border-t border-line pt-4">
                          <summary className="flex cursor-pointer items-center justify-between gap-3 rounded-md font-mono text-[0.56rem] uppercase tracking-[0.12em] text-fg/90 hover:text-accent-hover">
                            Full responsibilities
                            <ChevronDownIcon className="chevron h-4 w-4 text-secondary transition-transform duration-300" />
                          </summary>
                          <ul className="mt-3 space-y-3">
                            {job.highlights.slice(3).map((highlight) => (
                              <Highlight key={highlight} text={highlight} />
                            ))}
                          </ul>
                        </details>
                      )}

                      <div className="mt-5 border-t border-line pt-4">
                        <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-secondary">Selected projects</p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {job.projects.map((project) => (
                            <Link
                              key={project.slug}
                              to={`/projects/${project.slug}`}
                              className="group inline-flex items-center gap-1 rounded-[0.3rem] border border-line px-2.5 py-1.5 text-[0.68rem] font-medium text-fg/85 transition-colors hover:border-accent/45 hover:text-accent-hover"
                            >
                              {project.name}
                              <ArrowUpRightIcon width={10} height={10} className="opacity-50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </SectionHead>
  );
}
