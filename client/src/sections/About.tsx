import { profile } from '../data/profile';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import { ArrowUpRightIcon, BriefcaseIcon, DownloadIcon, MapPinIcon } from '../components/Icons';

const capabilities = [
  { title: 'Web applications', body: 'React.js, Next.js and TypeScript interfaces for real product workflows.' },
  { title: 'Mobile applications', body: 'React Native features shared with the same backend and design language.' },
  { title: 'Desktop applications', body: 'Electron.js and React desktop clients, including dual-monitor capture.' },
  { title: 'Production AI', body: 'RAG pipelines with embeddings, pgvector retrieval and source citations.' },
  { title: 'APIs and data', body: 'REST services with Node.js, Express.js and NestJS over SQL and document stores.' },
  { title: 'Performance and delivery', body: 'Code splitting, lazy loading, memoization and CI/CD-aware debugging.' },
];

const principles = [
  ['Own the whole path', 'From API contract and database model to the final interaction on screen.'],
  ['Build for production', 'Payments, permissions, real-time state and failure cases are part of the design.'],
  ['Make AI accountable', 'Citations, evidence checks and abstention over confident guesses.'],
];

export default function About() {
  return (
    <SectionHead
      id="about"
      index="01"
      eyebrow="Profile"
      title={
        <>
          Engineer across the <span className="serif-italic text-flare">whole stack</span>, from interface to inference.
        </>
      }
      description="Five years of building products where the frontend, backend and AI layer have to work as one system — not three separate demos."
    >
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <Reveal>
            <div className="space-y-5 text-[0.95rem] leading-relaxed text-secondary sm:text-base">
              <p className="text-lg leading-relaxed text-fg sm:text-xl">
                I&apos;m a full-stack developer with <span className="text-flare">five years of experience</span> building web, mobile and desktop
                applications — including SaaS platforms, payment workflows and production AI systems.
              </p>
              <p>
                My core is React.js, React Native, TypeScript, Node.js, Express.js and NestJS, backed by PostgreSQL and MongoDB. I work across the
                full slice: API contracts, business logic, database design, authentication, real-time updates and the interface people actually use.
              </p>
              <p>
                On the AI side, I built a production RAG chatbot in Python and FastAPI for a third-party risk platform: PDF and DOCX processing,
                embeddings, pgvector similarity search, source citations and integrations with OpenAI, Anthropic Claude and Gemini. I&apos;ve also
                worked on custom Python agents and MCP server integrations.
              </p>
              <p>
                I care about performance and reliability — code splitting, lazy loading, fewer unnecessary re-renders, and tracing issues across
                frontend, backend, APIs, databases and third-party services when something breaks in production.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-9 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {capabilities.map((item, index) => (
                <div key={item.title} className="group bg-panel p-4 transition-colors hover:bg-panel-2 sm:p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.55rem] tracking-[0.16em] text-flare">{String(index + 1).padStart(2, '0')}</span>
                    <ArrowUpRightIcon
                      width={13}
                      height={13}
                      className="text-muted/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-hover"
                    />
                  </div>
                  <h3 className="mt-2 text-[0.92rem] font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-1.5 text-[0.76rem] leading-relaxed text-secondary">{item.body}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {principles.map(([title, body]) => (
                <li key={title} className="border-l border-line-strong pl-4">
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-flare">{title}</p>
                  <p className="mt-1.5 text-[0.74rem] leading-relaxed text-secondary">{body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal variant="right" delay={100}>
          <aside className="panel relative overflow-hidden p-6 sm:p-7">
            <div
              aria-hidden
              className="absolute -right-20 -top-20 h-52 w-52 rounded-full opacity-70 blur-3xl"
              style={{ background: 'radial-gradient(circle, var(--flare-soft), transparent 70%)' }}
            />

            <div className="relative flex items-center justify-between">
              <p className="plate">Profile card</p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden /> available
              </span>
            </div>

            <div className="relative mt-6 flex items-center gap-4 border-b border-line pb-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[0.5rem] border border-line-strong bg-bg-2 font-display text-lg font-semibold">
                {profile.initials}
              </span>
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold leading-tight tracking-tight">{profile.name}</p>
                <p className="mt-1 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-flare">{profile.title}</p>
              </div>
            </div>

            <dl className="relative mt-5 space-y-3.5 text-sm">
              {[
                ['Based in', profile.location],
                ['Experience', '5 years'],
                ['Current role', 'AI Full-Stack Developer'],
                ['Company', 'WebOsmotic Private Limited'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                  <dt className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-secondary">{label}</dt>
                  <dd className="max-w-[60%] text-right text-[0.78rem] font-medium leading-snug text-fg">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="relative mt-5">
              <p className="eyebrow">Focus</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {profile.focus.slice(0, 6).map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-6 flex items-center justify-between border-t border-line pt-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-secondary">
                <MapPinIcon width={11} height={11} /> Surat, IN
              </span>
              <a href={profile.resumeAiFullStack} download className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold text-flare hover:underline">
                <DownloadIcon width={13} height={13} /> Resume
              </a>
            </div>

            <div className="relative mt-4 flex items-center gap-2 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-secondary">
              <BriefcaseIcon width={11} height={11} /> Web · Mobile · Desktop · AI
            </div>
          </aside>
        </Reveal>
      </div>
    </SectionHead>
  );
}
