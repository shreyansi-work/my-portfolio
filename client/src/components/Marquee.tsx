import { coreStack } from '../data/skills';
import { SparkIcon } from './Icons';

export default function Marquee() {
  const items = [...coreStack, ...coreStack];

  return (
    <div className="marquee relative overflow-hidden border-y border-line bg-bg-2/50 py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent" aria-hidden />
      <div className="flex w-max animate-marquee items-center">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-5 px-5" aria-hidden={index >= coreStack.length}>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-secondary">{item}</span>
            <SparkIcon width={9} height={9} className="text-flare/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
