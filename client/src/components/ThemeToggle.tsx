import { useTheme } from '../lib/theme';
import { MoonIcon, SunIcon } from './Icons';

type Props = {
  className?: string;
};

/** Compact light/dark switch. Shows the theme you will switch to. */
export default function ThemeToggle({ className = '' }: Props) {
  const { theme, toggleTheme } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  const label = `Switch to ${next} theme`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`icon-btn h-9 w-9 ${className}`}
      aria-label={label}
      title={label}
      data-theme-toggle
      data-current-theme={theme}
    >
      {theme === 'dark' ? <SunIcon width={16} height={16} /> : <MoonIcon width={16} height={16} />}
    </button>
  );
}
