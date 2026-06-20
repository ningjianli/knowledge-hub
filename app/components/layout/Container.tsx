import { cn } from '@/lib/utils';

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('w-full max-w-[1200px] mx-auto px-4 md:px-6 lg:px-12', className)}>
      {children}
    </div>
  );
}
