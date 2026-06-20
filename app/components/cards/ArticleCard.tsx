import Link from 'next/link';
import { Badge } from '@/app/components/ui/badge';
import { Article } from '@/app/types';
import { formatDate } from '@/app/lib/utils';
import { categoryMap } from '@/app/lib/constants';
import { Clock, Eye } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'compact';
}

export function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  const category = categoryMap[article.category];

  return (
    <Link href={`/article/${article.id}`} className="group block">
      <div className="bg-bg-secondary rounded-lg border border-border overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant={article.category as any}>{category.name}</Badge>
            {article.tags.slice(0, 1).map((tag) => (
              <Badge key={tag} variant="default">{tag}</Badge>
            ))}
          </div>
          <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="text-sm text-text-secondary line-clamp-2 mt-2">{article.summary}</p>
          <div className="flex items-center gap-3 mt-3 text-xs text-text-tertiary">
            <span>{formatDate(article.publishDate)}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readingTime} 分钟
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {article.viewCount}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
