import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

export function Input({ className, icon, ...props }: InputProps) {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary">
          {icon}
        </div>
      )}
      <input
        className={cn(
          'w-full bg-bg-tertiary border border-border rounded-lg',
          'text-text-primary placeholder:text-text-tertiary',
          'focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15',
          'transition-all duration-200',
          icon ? 'pl-10 pr-4' : 'px-4',
          'py-2.5',
          className
        )}
        {...props}
      />
    </div>
  );
}
