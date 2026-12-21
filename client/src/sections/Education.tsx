import { education } from '../data/education';
import { profile } from '../data/profile';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import { DownloadIcon, GraduationIcon, MapPinIcon } from '../components/Icons';

export default function Education() {
  return (
    <SectionHead
      id="education"
      index="07"
      eyebrow="Education"
      title={
        <>
          Formal IT foundations in <span className="serif-italic text-flare">Surat</span>.
        </>
      }
      description="A postgraduate and undergraduate background in Information Technology, followed by continuous hands-on product work."
      className="border-t border-line"
    >
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <ol className="grid gap-4 sm:grid-cols-2">
          {education.map((entry, index) => (
            <li key={entry.degree}>
              <Reveal delay={index * 80} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel p-5 shadow-[var(--shadow-card)] transition-colors hover:border-accent/40 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-[0.3rem] border border-flare/25 bg-flare/10 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-flare">
                      <GraduationIcon width={12} height={12} /> {entry.short}
                    </span>
                    <span className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-secondary">{entry.years}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight sm:text-xl">{entry.degree}</h3>
                  <p className="mt-2 text-[0.78rem] leading-relaxed text-secondary">{entry.institute}</p>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-5 -right-2 font-display text-[5rem] font-bold leading-none text-fg/[0.035] transition-transform duration-500 group-hover:-translate-y-1"
                  >
                    0{index + 1}
                  </span>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal variant="right" delay={100}>
          <aside className="panel relative h-full overflow-hidden p-6 sm:p-7">
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-70 blur-3xl"
              style={{ background: 'radial-gradient(circle, var(--flare-soft), transparent 70%)' }}
            />
            <div className="relative flex items-center justify-between">
              <p className="plate">Resume</p>
              <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-secondary">PDF</span>
            </div>
            <p className="relative mt-4 text-[0.86rem] leading-relaxed text-secondary">
              Two versions are kept current: one tuned for AI full-stack roles, and a general full-stack version. Both are real files served from
              this site.
            </p>
            <div className="relative mt-5 grid gap-2">
              <a
                href={profile.resumeAiFullStack}
                download
                className="group flex items-center justify-between gap-3 rounded-lg border border-line bg-bg-2/70 px-4 py-3 transition-colors hover:border-accent/40"
              >
                <span>
                  <span className="block text-[0.78rem] font-semibold text-fg group-hover:text-accent-hover">AI Full-Stack resume</span>
                  <span className="mt-0.5 block font-mono text-[0.48rem] uppercase tracking-[0.12em] text-secondary">Shreyansi_Resume_AI_FullStack.pdf</span>
                </span>
                <DownloadIcon width={16} height={16} className="shrink-0 text-secondary transition-colors group-hover:text-accent-hover" />
              </a>
              <a
                href={profile.resumeFullStack}
                download
                className="group flex items-center justify-between gap-3 rounded-lg border border-line bg-bg-2/70 px-4 py-3 transition-colors hover:border-accent/40"
              >
                <span>
                  <span className="block text-[0.78rem] font-semibold text-fg group-hover:text-accent-hover">Full-Stack resume</span>
                  <span className="mt-0.5 block font-mono text-[0.48rem] uppercase tracking-[0.12em] text-secondary">Shreyansi_Resume_FullStack.pdf</span>
                </span>
                <DownloadIcon width={16} height={16} className="shrink-0 text-secondary transition-colors group-hover:text-accent-hover" />
              </a>
            </div>
            <p className="relative mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-secondary">
              <MapPinIcon width={11} height={11} /> Surat, Gujarat, India
            </p>
          </aside>
        </Reveal>
      </div>
    </SectionHead>
  );
}
