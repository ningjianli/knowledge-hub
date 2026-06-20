import { Article } from '@/app/types';
import { getRelatedArticles } from '@/app/data/articles';
import { ArticleCard } from '@/app/components/cards/ArticleCard';

interface RelatedArticlesProps {
  article: Article;
}

export function RelatedArticles({ article }: RelatedArticlesProps) {
  const related = getRelatedArticles(article, 3);

  if (related.length === 0) return null;

  return (
    <section className="mt-12 pt-8 border-t border-border">
      <h2 className="text-xl font-semibold text-text-primary mb-6">相关文章</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {related.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  );
}
