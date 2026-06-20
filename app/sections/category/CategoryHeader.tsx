import { Category } from '@/app/types';
import { categoryMap } from '@/app/lib/constants';

interface CategoryHeaderProps {
  slug: string;
}

export function CategoryHeader({ slug }: CategoryHeaderProps) {
  const category = Object.values(categoryMap).find((c) => c.slug === slug);
  if (!category) return null;

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${category.colorLight}`}>
          <span className={`text-xl ${category.textColor}`}>
            {category.name[0]}
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary">{category.name}</h1>
      </div>
      <p className="text-text-secondary text-base">{category.description}</p>
    </div>
  );
}
