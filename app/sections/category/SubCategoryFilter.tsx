import { cn } from '@/lib/utils';

interface SubCategoryFilterProps {
  subCategories: { id: string; name: string; slug: string }[];
  activeSlug?: string;
  onSelect?: (slug: string) => void;
}

export function SubCategoryFilter({ subCategories, activeSlug, onSelect }: SubCategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      <button
        onClick={() => onSelect?.('')}
        className={cn(
          'px-3 py-1.5 rounded-lg text-sm transition-colors',
          !activeSlug
            ? 'bg-accent text-white'
            : 'bg-bg-tertiary text-text-secondary hover:bg-bg-tertiary'
        )}
      >
        全部
      </button>
      {subCategories.map((sub) => (
        <button
          key={sub.id}
          onClick={() => onSelect?.(sub.slug)}
          className={cn(
            'px-3 py-1.5 rounded-lg text-sm transition-colors',
            activeSlug === sub.slug
              ? 'bg-accent text-white'
              : 'bg-bg-tertiary text-text-secondary hover:bg-bg-tertiary'
          )}
        >
          {sub.name}
        </button>
      ))}
    </div>
  );
}
