import { profile } from '../data/profile';
import { useCountUp } from '../hooks/useCountUp';
import { useInView } from '../hooks/useInView';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import { ArrowUpRightIcon, CodeIcon, LeetCodeIcon } from '../components/Icons';

export default function LeetCode() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });
  const solved = useCountUp(100, inView, 1800);

  return (
    <SectionHead
      id="practice"
      index="06"
      eyebrow="Coding profile"
      title={
        <>
          Algorithms as a <span className="serif-italic text-flare">habit</span>.
        </>
      }
      description="Problem solving is ongoing practice, not a one-time milestone. The LeetCode profile below is the source of truth for activity."
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-bg-2/70">
          <div className="absolute inset-0 blueprint opacity-60" aria-hidden />
          <div
            aria-hidden
            className="absolute -right-20 top-0 h-72 w-72 rounded-full opacity-60 blur-3xl"
            style={{ background: 'radial-gradient(circle, var(--flare-soft), transparent 70%)' }}
          />

          <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-14">
            <div ref={ref}>
              <div className="flex items-center gap-2 text-flare">
                <LeetCodeIcon width={16} height={16} />
                <span className="font-mono text-[0.54rem] uppercase tracking-[0.18em]">leetcode / Shreyansi_Ariwala</span>
              </div>

              <p className="mt-5 font-display text-[4rem] font-semibold leading-[0.85] tracking-[-0.06em] sm:text-[5.5rem]">
                {solved}
                <span className="text-flare">+</span>
              </p>
              <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-secondary">problems solved</p>

              <p className="mt-5 max-w-md text-[0.86rem] leading-relaxed text-secondary">
                Regular practice with data structures and algorithms, alongside the day-to-day engineering work. No contest ratings, badges or
                rankings are claimed here — the public profile is linked directly.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={profile.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary group"
                >
                  View LeetCode profile
                  <ArrowUpRightIcon width={14} height={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <span className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-secondary">opens in a new tab</span>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-xl border border-line bg-bg/75 p-4 sm:p-5">
                <div className="flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.14em] text-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <CodeIcon width={12} height={12} /> Practice grid
                  </span>
                  <span className="text-flare">ongoing</span>
                </div>
                <div className="mt-4 grid grid-cols-10 gap-1.5" aria-hidden>
                  {Array.from({ length: 60 }).map((_, index) => {
                    const hot = [3, 7, 12, 18, 21, 27, 33, 36, 42, 47, 51, 56].includes(index);
                    const mid = [1, 5, 9, 14, 23, 29, 38, 44, 53, 58].includes(index);
                    return (
                      <span
                        key={index}
                        className="aspect-square rounded-[0.15rem] border"
                        style={{
                          borderColor: hot ? 'var(--flare)' : mid ? 'var(--acc-flare-line)' : 'var(--line)',
                          background: hot ? 'var(--flare)' : mid ? 'var(--flare-soft)' : 'transparent',
                          opacity: hot ? 0.9 : 1,
                        }}
                      />
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-secondary">
                  <span>Abstract illustration</span>
                  <span>not a stats export</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionHead>
  );
}
