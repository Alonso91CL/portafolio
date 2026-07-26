import { useState, useEffect } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = stored ? stored === 'dark' : prefersDark;
    setDark(isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggle}
      class="p-2 rounded-full hover:bg-muted transition-all duration-200 active:scale-95"
      aria-label={dark ? 'Modo claro' : 'Modo oscuro'}
    >
      <span class="material-symbols-outlined text-primary">
        {dark ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  );
}
