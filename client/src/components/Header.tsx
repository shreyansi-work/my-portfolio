import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { Link, useRouter } from '../lib/router';
import ThemeToggle from './ThemeToggle';
import { ArrowUpRightIcon, CloseIcon, DownloadIcon, GithubIcon, LinkedinIcon, MenuIcon } from './Icons';

export const NAV = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'skills', label: 'Skills', index: '02' },
  { id: 'work', label: 'Work', index: '03' },
  { id: 'journey', label: 'Journey', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
];
const IDS = NAV.map((n) => n.id);

export default function Header() {
  const [open, setOpen] = useState(false);
  const { path } = useRouter();
  const active = useActiveSection(IDS, path);
  const { progress, scrolled } = useScrollProgress();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  const onHome = path === '/';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? 'border-b border-line bg-bg/88 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <div className="container-x flex h-[4.4rem] items-center justify-between gap-4">
          <Link to="/" className="group flex items-center gap-3" aria-label={`${profile.name}, home`}>
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-[0.4rem] border border-line-strong bg-panel text-[0.66rem] font-bold tracking-tight transition-colors group-hover:border-accent">
              {profile.initials}
              <span className="absolute bottom-1 right-1 h-1 w-1 bg-flare" aria-hidden />
            </span>
            <span className="hidden leading-none sm:block">
              <span className="block font-display text-[0.86rem] font-semibold tracking-tight">{profile.name}</span>
              <span className="mt-1 block font-mono text-[0.52rem] uppercase tracking-[0.16em] text-secondary">{profile.title}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 rounded-lg border border-line bg-bg-2/70 p-1 lg:flex" aria-label="Main">
            {NAV.map((item) => {
              const isActive = onHome && active === item.id;
              return (
                <Link
                  key={item.id}
                  to={`/#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative flex items-center gap-1.5 rounded-[0.35rem] px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] transition-colors ${
                    isActive
                      ? 'bg-panel-2 text-fg shadow-[inset_0_0_0_1px_var(--line)]'
                      : 'text-secondary hover:bg-panel/60 hover:text-fg'
                  }`}
                >
                  <span className={`text-[0.5rem] ${isActive ? 'text-flare' : 'text-muted/70'}`}>{item.index}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={profile.resumeAiFullStack}
              download
              className="hidden items-center gap-2 rounded-[0.4rem] border border-line-strong px-3 py-2 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-fg transition-colors hover:border-accent hover:text-accent-hover sm:inline-flex"
            >
              <DownloadIcon width={13} height={13} />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="icon-btn h-9 w-9 lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              <MenuIcon width={18} height={18} />
            </button>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-transparent" aria-hidden>
          <div className="progress-accent h-px origin-left" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>

      {open && (
        <div
          id="mobile-nav"
          ref={panelRef}
          className="fixed inset-0 z-[70] flex flex-col bg-bg lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="absolute inset-0 blueprint opacity-50" aria-hidden />

          <div className="container-x relative flex h-[4.4rem] items-center justify-between">
            <span className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-[0.4rem] border border-line-strong bg-panel text-[0.66rem] font-bold">
                {profile.initials}
              </span>
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-secondary">Index</span>
            </span>
            <span className="flex items-center gap-2">
              <ThemeToggle />
              <button type="button" onClick={() => setOpen(false)} className="icon-btn h-9 w-9" aria-label="Close menu">
                <CloseIcon width={17} height={17} />
              </button>
            </span>
          </div>

          <nav className="container-x relative flex flex-1 flex-col justify-center py-6" aria-label="Mobile">
            <ul className="border-t border-line">
              {NAV.map((item) => (
                <li key={item.id} className="border-b border-line">
                  <Link
                    to={`/#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.6rem] text-flare">{item.index}</span>
                      <span className="font-display text-4xl font-medium tracking-tight transition-colors group-hover:text-accent-hover sm:text-5xl">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRightIcon width={18} height={18} className="text-secondary transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-hover" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="container-x relative flex items-center justify-between border-t border-line py-5">
            <div className="flex items-center gap-2">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn h-9 w-9" aria-label="GitHub (opens in a new tab)">
                <GithubIcon width={15} height={15} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn h-9 w-9" aria-label="LinkedIn (opens in a new tab)">
                <LinkedinIcon width={15} height={15} />
              </a>
            </div>
            <a href={profile.resumeAiFullStack} download className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-flare">
              <DownloadIcon width={14} height={14} /> Download resume
            </a>
          </div>
        </div>
      )}
    </>
  );
}
