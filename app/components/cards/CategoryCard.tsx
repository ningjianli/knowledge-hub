import Link from 'next/link';
import { Category } from '@/app/types';
import { Home, TrendingUp, Code2, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap = {
  Home: Home,
  TrendingUp: TrendingUp,
  Code2: Code2,
  Heart: Heart,
};

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = iconMap[category.icon as keyof typeof iconMap] || Home;

  return (
    <Link href={`/category/${category.slug}`} className="group block">
      <div className="bg-bg-secondary rounded-xl border border-border p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 hover:border-accent/20">
        <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center mb-4', category.colorLight)}>
          <Icon className={cn('w-6 h-6', category.textColor)} />
        </div>
        <h3 className="text-lg font-semibold text-text-primary mb-1">{category.name}</h3>
        <p className="text-sm text-text-secondary mb-3">{category.description}</p>
        <span className="text-xs text-text-tertiary">{category.articleCount} 篇文章</span>
      </div>
    </Link>
  );
}
