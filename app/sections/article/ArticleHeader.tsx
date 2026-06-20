import { Article } from '@/app/types';
import { formatDateDetailed } from '@/app/lib/utils';
import { categoryMap } from '@/app/lib/constants';
import { Clock, Eye, Heart, Bookmark } from 'lucide-react';

interface ArticleHeaderProps {
  article: Article;
}

export function ArticleHeader({ article }: ArticleHeaderProps) {
  const category = categoryMap[article.category];

  return (
    <header className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className={`text-sm font-medium px-2 py-0.5 rounded ${category.colorLight} ${category.textColor}`}>
          {category.name}
        </span>
        {article.tags.map((tag) => (
          <span key={tag} className="text-xs text-text-tertiary">#{tag}</span>
        ))}
      </div>
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary leading-tight mb-4">
        {article.title}
      </h1>
      <p className="text-base text-text-secondary leading-relaxed mb-4">
        {article.summary}
      </p>
      <div className="flex flex-wrap items-center gap-4 text-sm text-text-tertiary">
        <span>{article.author.name}</span>
        <span>{formatDateDetailed(article.publishDate)}</span>
        <span className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          {article.readingTime} 分钟阅读
        </span>
        <span className="flex items-center gap-1">
          <Eye className="w-4 h-4" />
          {article.viewCount} 阅读
        </span>
      </div>
    </header>
  );
}
