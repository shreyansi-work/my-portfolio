import { achievements, type Achievement } from '../data/achievements';
import { useCountUp } from '../hooks/useCountUp';
import { useInView } from '../hooks/useInView';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import { BriefcaseIcon, CodeIcon, GlobeIcon, LayersIcon, SparkIcon, TerminalIcon } from '../components/Icons';

function AchievementIcon({ icon }: { icon: Achievement['icon'] }) {
  const props = { width: 15, height: 15 };
  if (icon === 'years') return <BriefcaseIcon {...props} />;
  if (icon === 'api') return <TerminalIcon {...props} />;
  if (icon === 'projects') return <GlobeIcon {...props} />;
  if (icon === 'delivered') return <LayersIcon {...props} />;
  if (icon === 'code') return <CodeIcon {...props} />;
  return <SparkIcon {...props} />;
}

function Counter({ item, start }: { item: Achievement; start: boolean }) {
  const value = useCountUp(item.value, start, 1700);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-panel p-4 shadow-[var(--shadow-card)] transition-colors hover:border-accent/40 sm:p-5">
      <div
        aria-hidden
        className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(circle, var(--flare-soft), transparent 70%)' }}
      />
      <div className="relative flex items-center justify-between">
        <span className="grid h-8 w-8 place-items-center rounded-[0.35rem] border border-line bg-bg-2 text-flare">
          <AchievementIcon icon={item.icon} />
        </span>
        <span className="h-1.5 w-1.5 rotate-45 bg-flare/50" aria-hidden />
      </div>
      <div className="relative mt-6">
        <p className="font-display text-[2.2rem] font-semibold leading-none tracking-[-0.05em] sm:text-[2.5rem]">
          {value}
          <span className="text-flare">{item.suffix}</span>
        </p>
        <p className="mt-2 text-[0.76rem] font-semibold leading-snug text-fg">{item.label}</p>
        <p className="mt-1.5 text-[0.68rem] leading-relaxed text-secondary">{item.detail}</p>
      </div>
    </article>
  );
}

export default function Achievements() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <SectionHead
      id="achievements"
      index="04"
      eyebrow="By the numbers"
      title={
        <>
          Delivery, <span className="serif-italic text-flare">counted honestly</span>.
        </>
      }
      description="Hands-on delivery numbers from five years across two product teams. These are different views of the same body of work — not additive, and not GitHub repository counts."
      className="border-y border-line bg-bg-2/30"
    >
      <div ref={ref} className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {achievements.map((item, index) => (
          <Reveal key={item.label} delay={index * 60} className={index === 5 ? 'col-span-2 md:col-span-1' : ''}>
            <Counter item={item} start={inView} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-line pt-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-secondary">
            5+ years · 10+ professional projects · 50+ APIs · 5+ delivered · 100+ problems · 12K+ clients reached
          </p>
          <p className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-flare">measured in shipped work</p>
        </div>
      </Reveal>
    </SectionHead>
  );
}
