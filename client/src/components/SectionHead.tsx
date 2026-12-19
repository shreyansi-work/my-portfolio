import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Shared editorial section frame: plate number, rule, display title, content. */
export default function SectionHead({ id, index, eyebrow, title, description, aside, children, className = '' }: Props) {
  return (
    <section id={id} className={`relative scroll-mt-0 py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className="container-x">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[0.68rem] font-medium tracking-[0.18em] text-flare">PLATE {index}</span>
            <span className="h-px flex-1 bg-line" aria-hidden />
            <span className="eyebrow">{eyebrow}</span>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12">
            <h2 className="max-w-3xl text-[2.15rem] leading-[0.98] font-semibold sm:text-[3rem] lg:text-[3.6rem]">{title}</h2>
            <div className="lg:pb-1">
              {description && <p className="max-w-xl text-[0.92rem] leading-relaxed text-muted sm:text-base">{description}</p>}
              {aside && <div className="mt-4">{aside}</div>}
            </div>
          </div>
        </Reveal>
        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
