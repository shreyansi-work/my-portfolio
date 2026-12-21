import { useEffect, useState, type KeyboardEvent } from 'react';
import { skillGroups, type Skill, type SkillGroup } from '../data/skills';
import { useInView } from '../hooks/useInView';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import { BeakerIcon, CloudIcon, CodeIcon, CpuIcon, DatabaseIcon, LayersIcon, TerminalIcon } from '../components/Icons';

function GroupIcon({ groupKey, width = 16, height = 16 }: { groupKey: string; width?: number; height?: number }) {
  const props = { width, height };
  if (groupKey === 'frontend') return <LayersIcon {...props} />;
  if (groupKey === 'backend') return <TerminalIcon {...props} />;
  if (groupKey === 'languages') return <CodeIcon {...props} />;
  if (groupKey === 'ai') return <CpuIcon {...props} />;
  if (groupKey === 'data') return <DatabaseIcon {...props} />;
  if (groupKey === 'devops') return <CloudIcon {...props} />;
  return <BeakerIcon {...props} />;
}

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = window.setTimeout(() => setWidth(skill.level), delay);
    return () => window.clearTimeout(timer);
  }, [inView, skill.level, delay]);

  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[0.78rem] font-medium text-fg">{skill.name}</span>
        <span className="font-mono text-[0.58rem] text-secondary">{skill.level}%</span>
      </div>
      <div
        className="mt-2 h-[4px] overflow-hidden rounded-full bg-line"
        role="img"
        aria-label={`${skill.name}: ${skill.level} percent self-assessed proficiency`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-flare/40 to-flare transition-[width] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function Gauge({ value }: { value: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });
  const radius = 32;
  const circumference = 2 * Math.PI * radius;

  return (
    <div ref={ref} className="relative h-[86px] w-[86px] shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="40" cy="40" r={radius} fill="none" stroke="var(--line)" strokeWidth="2.5" />
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke="var(--flare)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={inView ? circumference - (circumference * value) / 100 : circumference}
          className="transition-[stroke-dashoffset] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-lg font-semibold leading-none">{value}%</span>
        <span className="mt-1 font-mono text-[0.4rem] uppercase tracking-[0.16em] text-secondary">avg</span>
      </div>
    </div>
  );
}

function average(group: SkillGroup) {
  return Math.round(group.skills.reduce((sum, skill) => sum + skill.level, 0) / group.skills.length);
}

export default function Skills() {
  const [active, setActive] = useState(0);
  const group = skillGroups[active];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % skillGroups.length;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + skillGroups.length) % skillGroups.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = skillGroups.length - 1;
    setActive(next);
    document.getElementById(`skill-tab-${skillGroups[next].key}`)?.focus();
  };

  return (
    <SectionHead
      id="skills"
      index="02"
      eyebrow="Toolkit"
      title={
        <>
          A stack chosen for <span className="serif-italic text-flare">shipping</span>, not collecting badges.
        </>
      }
      description="Grouped by the work each tool does. Percentages are self-assessed working proficiency from real project use — not certifications or verified test scores."
      className="border-y border-line bg-bg-2/30"
    >
      <div className="grid min-w-0 gap-8 lg:grid-cols-[0.36fr_0.64fr] lg:gap-10">
        <Reveal className="min-w-0">
          <div
            className="flex max-w-full gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
          >
            {skillGroups.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.key}
                  id={`skill-tab-${item.key}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`skill-panel-${item.key}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`group relative flex shrink-0 items-center gap-3 rounded-lg border px-3.5 py-3 text-left transition-all lg:w-full lg:px-4 ${
                    selected
                      ? 'border-line-strong bg-panel-2 text-fg'
                      : 'border-transparent bg-transparent text-secondary hover:border-line hover:bg-panel hover:text-fg'
                  }`}
                >
                  {selected && <span className="absolute inset-y-3 left-0 hidden w-px bg-flare lg:block" aria-hidden />}
                  <span className={`font-mono text-[0.52rem] ${selected ? 'text-flare' : 'text-secondary/60'}`}>{String(index + 1).padStart(2, '0')}</span>
                  <span className={`hidden h-8 w-8 shrink-0 place-items-center rounded-[0.35rem] border lg:grid ${selected ? 'border-flare/40 bg-flare/10 text-flare' : 'border-line bg-bg-2 text-secondary'}`}>
                    <GroupIcon groupKey={item.key} width={14} height={14} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block whitespace-nowrap text-[0.76rem] font-semibold lg:whitespace-normal">{item.title}</span>
                    <span className="mt-0.5 hidden font-mono text-[0.48rem] uppercase tracking-[0.12em] text-secondary lg:block">
                      {item.skills.length} skills · {average(item)}%
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 hidden font-mono text-[0.52rem] leading-relaxed text-secondary lg:block">
            Levels are honest working estimates, reviewed as the stack evolves.
          </p>
        </Reveal>

        <Reveal variant="right" delay={80} className="min-w-0">
          <div
            key={group.key}
            id={`skill-panel-${group.key}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${group.key}`}
            className="panel relative overflow-hidden p-5 sm:p-7"
          >
            <div
              aria-hidden
              className="absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-60 blur-3xl"
              style={{ background: 'radial-gradient(circle, var(--flare-soft), transparent 70%)' }}
            />

            <div className="relative flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-flare">
                  <GroupIcon groupKey={group.key} width={15} height={15} />
                  <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em]">{group.short}</span>
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{group.title}</h3>
                <p className="mt-2 max-w-md text-[0.8rem] leading-relaxed text-secondary">{group.blurb}</p>
              </div>
              <Gauge value={average(group)} />
            </div>

            <div className="relative mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {group.skills.map((skill, index) => (
                <SkillBar key={`${group.key}-${skill.name}`} skill={skill} delay={index * 55} />
              ))}
            </div>

            <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-secondary">
                {group.skills.length} tools in this area
              </span>
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-flare">self-assessed · production-tested</span>
            </div>
          </div>
        </Reveal>
      </div>
    </SectionHead>
  );
}
