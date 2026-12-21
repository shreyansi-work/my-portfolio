import { Link } from '../lib/router';
import { usePageMeta } from '../lib/seo';
import { projects } from '../data/projects';
import Reveal from '../components/Reveal';
import { ArrowRightIcon, ArrowUpRightIcon } from '../components/Icons';

export default function NotFound() {
  usePageMeta('Page not found', 'The page you requested does not exist. Browse the portfolio or return to the home page.');

  const featured = projects.slice(0, 4);

  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden pb-20 pt-32 sm:pt-36">
      <div aria-hidden className="absolute inset-0 -z-20 blueprint opacity-70" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: 'radial-gradient(640px circle at 70% 20%, var(--glow-flare), transparent 68%)' }}
      />

      <div className="container-x">
        <p className="flex items-center gap-3 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-flare">
          <span className="h-px w-7 bg-flare" aria-hidden /> Error 404
        </p>
        <h1 className="mt-5 font-display text-[clamp(4.5rem,16vw,11rem)] font-semibold leading-[0.82] tracking-[-0.07em]">
          Off the <span className="serif-italic text-flare">map</span>.
        </h1>
        <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-secondary sm:text-base">
          This page does not exist — or it moved during the redesign. The work is all still here; start from the project index or head back
          home.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/#work" className="btn-primary px-5 py-3 text-[0.68rem]">
            View projects <ArrowRightIcon width={14} height={14} />
          </Link>
          <Link to="/" className="btn-ghost px-5 py-3 text-[0.68rem]">
            Back to home
          </Link>
        </div>

        <Reveal delay={120} className="mt-14 max-w-3xl">
          <p className="eyebrow">Popular case studies</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {featured.map((project) => (
              <li key={project.slug}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-panel px-4 py-3 shadow-[var(--shadow-card)] transition-colors hover:border-accent/40"
                >
                  <span>
                    <span className="block text-[0.86rem] font-semibold tracking-tight text-fg group-hover:text-accent-hover">{project.name}</span>
                    <span className="mt-0.5 block font-mono text-[0.5rem] uppercase tracking-[0.14em] text-secondary">{project.category}</span>
                  </span>
                  <ArrowUpRightIcon width={14} height={14} className="shrink-0 text-secondary transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-hover" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
