'use client';

import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // Private browsing can block storage. The switch still works for this visit.
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label="Switch between light and dark"
      className="grid size-10 place-items-center rounded text-muted hover:text-ink"
    >
      <Moon size={19} className="dark:hidden" aria-hidden />
      <Sun size={19} className="hidden dark:block" aria-hidden />
    </button>
  );
}
