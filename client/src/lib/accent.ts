export type Accent = 'flare' | 'beam' | 'mint' | 'gold' | 'violet';

/**
 * Per-project accent tokens. The actual colour values live in `index.css` under
 * `--acc-*` so every accent resolves to its light- or dark-theme ink.
 */
export const accentMap: Record<
  Accent,
  { hex: string; soft: string; line: string; text: string; bg: string; border: string }
> = {
  flare: {
    hex: 'var(--acc-flare)',
    soft: 'var(--acc-flare-soft)',
    line: 'var(--acc-flare-line)',
    text: 'text-flare',
    bg: 'bg-flare',
    border: 'border-flare/40',
  },
  beam: {
    hex: 'var(--acc-beam)',
    soft: 'var(--acc-beam-soft)',
    line: 'var(--acc-beam-line)',
    text: 'text-beam',
    bg: 'bg-beam',
    border: 'border-beam/40',
  },
  mint: {
    hex: 'var(--acc-mint)',
    soft: 'var(--acc-mint-soft)',
    line: 'var(--acc-mint-line)',
    text: 'text-mint',
    bg: 'bg-mint',
    border: 'border-mint/40',
  },
  gold: {
    hex: 'var(--acc-gold)',
    soft: 'var(--acc-gold-soft)',
    line: 'var(--acc-gold-line)',
    text: 'text-gold',
    bg: 'bg-gold',
    border: 'border-gold/40',
  },
  violet: {
    hex: 'var(--acc-violet)',
    soft: 'var(--acc-violet-soft)',
    line: 'var(--acc-violet-line)',
    text: 'text-violet',
    bg: 'bg-violet',
    border: 'border-violet/40',
  },
};
