import { useEffect, useRef, type CSSProperties } from 'react';
import { profile } from '../data/profile';
import HeroSchematic from '../components/HeroSchematic';
import { ArrowDownIcon, ArrowRightIcon, DownloadIcon, GithubIcon, LeetCodeIcon, LinkedinIcon, MailIcon } from '../components/Icons';
import RotatingTitle from '../components/RotatingTitle';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let raf = 0;
    const onMove = (event: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty('--tilt-x', `${(x * 10).toFixed(2)}px`);
        el.style.setProperty('--tilt-y', `${(y * 10).toFixed(2)}px`);
        raf = 0;
      });
    };
    el.addEventListener('pointermove', onMove);
    return () => {
      el.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:min-h-[100svh] lg:pb-16 lg:pt-36"
      style={{ '--tilt-x': '0px', '--tilt-y': '0px' } as CSSProperties}
    >
      <div aria-hidden className="absolute inset-0 -z-20 blueprint opacity-70 [mask-image:radial-gradient(ellipse_at_50%_38%,black,transparent_78%)]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(720px circle at 78% 6%, var(--glow-flare), transparent 65%), radial-gradient(680px circle at 8% 82%, var(--glow-beam), transparent 68%)',
        }}
      />

      {/* Blueprint rulers */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-2 -z-10 hidden w-3 opacity-60 lg:block"
        style={{ backgroundImage: 'repeating-linear-gradient(to bottom, var(--rule) 0 1px, transparent 1px 44px)' }}
      />
      <div
        aria-hidden
        className="absolute inset-y-0 right-2 -z-10 hidden w-3 opacity-60 lg:block"
        style={{ backgroundImage: 'repeating-linear-gradient(to bottom, var(--rule) 0 1px, transparent 1px 44px)' }}
      />
      <span
        aria-hidden
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[0.52rem] uppercase tracking-[0.34em] text-muted xl:block"
        style={{ writingMode: 'vertical-rl' }}
      >
        Portfolio — dossier 2026
      </span>

      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <span className="inline-flex items-center gap-2 rounded-[0.35rem] border border-line bg-panel px-2.5 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
            </span>
            <span className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-fg/90">{profile.availability}</span>
          </span>
          <span className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-secondary">
            {profile.location} · {profile.facts.timezone}
          </span>
        </div>

        <div className="grid items-center gap-14 pt-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pt-14">
          <div className="min-w-0">
            <p className="flex items-center gap-3 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-secondary">
              <span className="h-px w-8 bg-flare" aria-hidden />
              Hello, I&apos;m
            </p>

            <h1 className="mt-4" aria-label={`${profile.name} — ${profile.title}`}>
              <span className="block animate-rise font-display text-[clamp(3.35rem,10.2vw,8.2rem)] font-semibold uppercase leading-[0.82] tracking-[-0.06em]">
                Shreyansi
              </span>
              <span className="mt-1 flex items-end gap-3 sm:gap-5" style={{ animationDelay: '90ms' }}>
                <span className="animate-rise block font-display text-[clamp(3.35rem,10.2vw,8.2rem)] font-semibold uppercase leading-[0.82] tracking-[-0.06em] text-stroke">
                  Ariwala
                </span>
                <span className="mb-2 h-2.5 w-2.5 shrink-0 bg-flare sm:mb-3 sm:h-3.5 sm:w-3.5" aria-hidden />
              </span>
            </h1>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-secondary sm:text-[0.72rem]">
              <span>I build as a</span>
              <RotatingTitle titles={profile.rotatingTitles} />
            </div>

            <p className="mt-5 max-w-xl text-[0.94rem] leading-relaxed text-secondary sm:text-base">{profile.intro}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#work" className="btn-primary group">
                View projects
                <ArrowRightIcon width={15} height={15} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a href={profile.resumeAiFullStack} download className="btn-ghost group">
                <DownloadIcon width={15} height={15} className="transition-transform group-hover:translate-y-0.5" />
                Download resume
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn h-9 w-9"
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  <GithubIcon width={15} height={15} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn h-9 w-9"
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <LinkedinIcon width={15} height={15} />
                </a>
                <a
                  href={profile.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn h-9 w-9"
                  aria-label="LeetCode profile (opens in a new tab)"
                >
                  <LeetCodeIcon width={15} height={15} />
                </a>
                <a href={`mailto:${profile.email}`} className="icon-btn h-9 w-9" aria-label="Send an email">
                  <MailIcon width={15} height={15} />
                </a>
              </div>
              <span className="hidden h-4 w-px bg-line sm:block" aria-hidden />
              <a href={`mailto:${profile.email}`} className="link-underline font-mono text-[0.64rem] text-secondary hover:text-fg">
                {profile.email}
              </a>
            </div>

            <dl className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-5">
              {[
                ['5+', 'years experience'],
                ['50+', 'REST APIs'],
                ['AI', 'in production'],
              ].map(([value, label]) => (
                <div key={label} className="flex items-baseline gap-2">
                  <dt className="sr-only">{label}</dt>
                  <dd className="flex items-baseline gap-2">
                    <span className="font-display text-lg font-semibold text-fg">{value}</span>
                    <span className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-secondary">{label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="relative"
            style={{
              transform: 'translate3d(var(--tilt-x, 0px), var(--tilt-y, 0px), 0)',
              transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <HeroSchematic />
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-line pt-5 sm:mt-20">
          <a href="#about" className="group inline-flex items-center gap-3 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-secondary hover:text-fg">
            <span className="grid h-8 w-8 place-items-center rounded-[0.35rem] border border-line transition-colors group-hover:border-accent group-hover:text-accent-hover">
              <ArrowDownIcon width={14} height={14} className="transition-transform group-hover:translate-y-0.5" />
            </span>
            Scroll to explore
          </a>
          <span className="hidden font-mono text-[0.54rem] uppercase tracking-[0.14em] text-secondary sm:block">21.1702° N · 72.8311° E</span>
        </div>
      </div>
    </section>
  );
}
