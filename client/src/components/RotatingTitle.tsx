import { useEffect, useState } from 'react';

export default function RotatingTitle({ titles, interval = 2800 }: { titles: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || titles.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % titles.length), interval);
    return () => window.clearInterval(timer);
  }, [paused, titles.length, interval]);

  return (
    <span
      className="inline-flex min-w-0 items-baseline gap-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="text-muted/60" aria-hidden>
        /
      </span>
      <span className="relative inline-block overflow-hidden py-0.5 align-bottom">
        <span key={index} className="animate-word inline-block text-flare">
          {titles[index]}
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {titles[index]}
      </span>
    </span>
  );
}
