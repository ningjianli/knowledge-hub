'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', toggle);
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 w-10 h-10 bg-bg-elevated border border-border rounded-full shadow-lg flex items-center justify-center hover:bg-bg-tertiary transition-colors z-40"
      aria-label="回到顶部"
    >
      <ArrowUp className="w-5 h-5 text-text-primary" />
    </button>
  );
}
