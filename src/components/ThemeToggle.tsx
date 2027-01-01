'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isNight = theme === 'night';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isNight ? 'Switch to Day mode' : 'Switch to Night mode'}
      aria-pressed={isNight}
      className="theme-surface inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-1.5 font-mono-label text-[11px] uppercase tracking-wider text-[var(--text)] hover:border-[var(--accent-text)]"
    >
      {isNight ? (
        <>
          <Sun className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
          <span>Day</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
          <span>Night</span>
        </>
      )}
    </button>
  );
}
