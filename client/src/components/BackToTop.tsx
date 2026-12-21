import { useScrollProgress } from '../hooks/useScrollProgress';
import { ArrowUpIcon } from './Icons';

export default function BackToTop() {
  const { progress, scrolled } = useScrollProgress();
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const visible = scrolled && progress > 0.04;
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-lg border border-line-strong bg-bg/85 text-fg shadow-[0_18px_44px_-18px_var(--shadow-plate)] backdrop-blur-xl transition-all duration-300 hover:border-accent hover:text-accent-hover sm:bottom-7 sm:right-7 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden>
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="var(--flare)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - circumference * progress}
        />
      </svg>
      <ArrowUpIcon width={16} height={16} />
    </button>
  );
}
