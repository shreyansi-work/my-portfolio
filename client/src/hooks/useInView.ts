import { useEffect, useRef, useState } from 'react';

/** Observes an element once and reports when it first enters the viewport. */
export function useInView<T extends HTMLElement = HTMLDivElement>(options?: {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const once = options?.once !== false;
  const threshold = options?.threshold ?? 0.15;
  const rootMargin = options?.rootMargin ?? '0px 0px -8% 0px';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    let finished = false;
    let observer: IntersectionObserver | null = null;
    const markVisible = () => {
      if (once) {
        if (finished) return;
        finished = true;
        observer?.disconnect();
      }
      setInView(true);
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) markVisible();
        else if (!once) setInView(false);
      },
      { threshold, rootMargin },
    );
    observer.observe(el);

    // Settle checks: a route change can jump the page instantly in the same frames the
    // observer starts up. Re-check shortly after mount so in-view content is never left hidden.
    const timers: number[] = [];
    if (once) {
      const settle = () => {
        if (finished) return;
        const rect = el.getBoundingClientRect();
        const viewport = window.innerHeight || document.documentElement.clientHeight;
        const shown = Math.min(rect.bottom, viewport) - Math.max(rect.top, 0);
        if (rect.height > 0 && shown >= rect.height * Math.min(threshold, 0.5)) markVisible();
      };
      [100, 300, 700].forEach((ms) => timers.push(window.setTimeout(settle, ms)));
    }

    return () => {
      observer?.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}
