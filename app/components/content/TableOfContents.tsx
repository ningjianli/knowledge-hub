'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { TableOfContentsItem } from '@/app/types';
import { List } from 'lucide-react';

interface TableOfContentsProps {
  toc: TableOfContentsItem[];
}

export function TableOfContents({ toc }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -60% 0px' }
    );

    toc.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [toc]);

  if (toc.length === 0) return null;

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <div className="hidden lg:block sticky top-24">
        <div className="flex items-center gap-2 mb-4 text-text-secondary">
          <List className="w-4 h-4" />
          <span className="text-sm font-medium">目录</span>
        </div>
        <nav className="space-y-1">
          {toc.map((item) => (
            <button
              key={item.id}
              onClick={() => handleClick(item.id)}
              className={cn(
                'block text-sm text-left w-full py-1 transition-colors duration-150 border-l-2 pl-3',
                item.level === 3 && 'ml-3',
                activeId === item.id
                  ? 'border-accent text-accent font-medium'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              )}
            >
              {item.text}
            </button>
          ))}
        </nav>
      </div>

      <div className="lg:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-sm text-text-secondary mb-4"
        >
          <List className="w-4 h-4" />
          <span>目录</span>
        </button>
        {isOpen && (
          <div className="bg-bg-secondary border border-border rounded-lg p-4 mb-6">
            <nav className="space-y-1">
              {toc.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className={cn(
                    'block text-sm text-left w-full py-1 transition-colors duration-150',
                    item.level === 3 && 'ml-4',
                    activeId === item.id ? 'text-accent font-medium' : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  {item.text}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </>
  );
}
