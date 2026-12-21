import { profile } from '../data/profile';
import { Link } from '../lib/router';
import { ArrowUpRightIcon, GithubIcon, LeetCodeIcon, LinkedinIcon, MailIcon } from './Icons';

const explore = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#work', label: 'Selected work' },
  { href: '/#journey', label: 'Experience' },
  { href: '/#contact', label: 'Contact' },
];

const work = [
  { href: '/projects/narad', label: 'Narad' },
  { href: '/projects/finlens-rag-ai', label: 'FinLens RAG AI' },
  { href: '/projects/deepresearch-ai', label: 'DeepResearch AI' },
  { href: '/projects/mabel', label: 'Mabel' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-x relative z-10 pt-14 sm:pt-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.6fr_0.7fr_0.7fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3" aria-label={`${profile.name}, home`}>
              <span className="grid h-10 w-10 place-items-center rounded-[0.4rem] border border-line-strong bg-panel text-[0.72rem] font-bold">
                {profile.initials}
              </span>
              <span>
                <span className="block font-display text-base font-semibold tracking-tight">{profile.name}</span>
                <span className="mt-0.5 block font-mono text-[0.52rem] uppercase tracking-[0.16em] text-secondary">{profile.title}</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[0.82rem] leading-relaxed text-secondary">
              Full-stack engineer building production web, mobile, desktop and AI products from Surat, India.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn h-9 w-9" aria-label="GitHub (opens in a new tab)">
                <GithubIcon width={15} height={15} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn h-9 w-9" aria-label="LinkedIn (opens in a new tab)">
                <LinkedinIcon width={15} height={15} />
              </a>
              <a href={profile.leetcode} target="_blank" rel="noopener noreferrer" className="icon-btn h-9 w-9" aria-label="LeetCode (opens in a new tab)">
                <LeetCodeIcon width={15} height={15} />
              </a>
              <a href={`mailto:${profile.email}`} className="icon-btn h-9 w-9" aria-label="Email">
                <MailIcon width={15} height={15} />
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="link-underline text-[0.8rem] text-secondary transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Selected projects">
            <p className="eyebrow">Case studies</p>
            <ul className="mt-4 space-y-2.5">
              {work.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="link-underline text-[0.8rem] text-secondary transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-[0.8rem]">
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 text-secondary transition-colors hover:text-fg">
                  GitHub <ArrowUpRightIcon width={11} height={11} />
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 text-secondary transition-colors hover:text-fg">
                  LinkedIn <ArrowUpRightIcon width={11} height={11} />
                </a>
              </li>
              <li>
                <a href={profile.leetcode} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 text-secondary transition-colors hover:text-fg">
                  LeetCode <ArrowUpRightIcon width={11} height={11} />
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="link-underline break-all text-secondary transition-colors hover:text-fg">
                  {profile.email}
                </a>
              </li>
            </ul>
            <a href={profile.resumeAiFullStack} download className="btn-ghost mt-5 px-4 py-2.5 text-[0.64rem]">
              Download resume
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line py-6 text-[0.68rem] text-secondary sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.52rem] uppercase tracking-[0.14em]">End of dossier · React · Express · MongoDB</p>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none relative -mb-[0.14em] select-none overflow-hidden text-center">
        <span className="block whitespace-nowrap font-display text-[18.5vw] font-bold leading-[0.78] tracking-[-0.07em] text-stroke opacity-60">
          SHREYANSI
        </span>
      </div>
    </footer>
  );
}
