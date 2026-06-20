import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'life' | 'finance' | 'tech' | 'health';
  children: React.ReactNode;
}

export function Badge({ children, className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: 'bg-bg-tertiary text-text-secondary',
    accent: 'bg-accent-light text-accent',
    life: 'bg-life-light text-life',
    finance: 'bg-finance-light text-finance',
    tech: 'bg-tech-light text-tech',
    health: 'bg-health-light text-health',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded px-2 py-0.5 text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
