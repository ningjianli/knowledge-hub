"use client";

import { cn } from '@/lib/utils';
import { useThemeStore } from '@/app/stores/themeStore';
import { Moon, Sun, Monitor } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-9 h-9" />;
  }

  return (
    <div className="relative">
      <button
        onClick={() => {
          const next = resolvedTheme === 'light' ? 'dark' : 'light';
          setTheme(next);
        }}
        className={cn(
          'w-9 h-9 rounded-lg flex items-center justify-center',
          'transition-colors duration-200',
          'hover:bg-bg-tertiary'
        )}
        aria-label="切换主题"
      >
        {resolvedTheme === 'dark' ? (
          <Moon className="w-5 h-5 text-text-primary" />
        ) : (
          <Sun className="w-5 h-5 text-text-primary" />
        )}
      </button>
    </div>
  );
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const store = useThemeStore.getState();
    const resolved = store.theme === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : store.theme;
    document.documentElement.classList.toggle('dark', resolved === 'dark');
  }, []);

  return <>{children}</>;
}
