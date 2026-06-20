import { cn } from '@/lib/utils';
import { SortOrder } from '@/app/types';

interface ArticleSortProps {
  currentSort: SortOrder;
  onSortChange: (sort: SortOrder) => void;
}

export function ArticleSort({ currentSort, onSortChange }: ArticleSortProps) {
  const options = [
    { value: SortOrder.LATEST, label: '最新' },
    { value: SortOrder.POPULAR, label: '热门' },
    { value: SortOrder.READING_TIME, label: '阅读时长' },
  ];

  return (
    <div className="flex items-center gap-2 mb-6">
      <span className="text-sm text-text-tertiary">排序：</span>
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onSortChange(option.value)}
          className={cn(
            'px-3 py-1.5 rounded-lg text-sm transition-colors',
            currentSort === option.value
              ? 'bg-accent text-white'
              : 'bg-bg-tertiary text-text-secondary hover:bg-bg-tertiary'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
