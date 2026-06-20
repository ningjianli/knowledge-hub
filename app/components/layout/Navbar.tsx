'use client';

import { useState } from 'react';
import { Container } from './Container';
import { ThemeToggle } from '@/app/components/theme/ThemeProvider';
import { Search, Menu, X, BookOpen } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/app/lib/constants';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-bg-primary/80 backdrop-blur-md border-b border-border">
      <Container>
        <nav className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-text-primary font-bold text-lg">
            <BookOpen className="w-6 h-6 text-accent" />
            <span>{SITE_CONFIG.name}</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors duration-150',
                  pathname === link.href ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/search"
              className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-bg-tertiary transition-colors"
              aria-label="搜索"
            >
              <Search className="w-5 h-5 text-text-primary" />
            </Link>
            <ThemeToggle />
            <button
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center hover:bg-bg-tertiary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="菜单"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-text-primary" /> : <Menu className="w-5 h-5 text-text-primary" />}
            </button>
          </div>
        </nav>
      </Container>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-bg-primary">
          <Container className="py-4">
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                    pathname === link.href
                      ? 'bg-accent-light text-accent'
                      : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
