import Link from 'next/link';
import { Container } from '@/app/components/layout/Container';
import { ArticleCard } from '@/app/components/cards/ArticleCard';
import { getLatestArticles } from '@/app/data/articles';
import { ArrowRight } from 'lucide-react';

export function FeaturedArticles() {
  const articles = getLatestArticles(6);

  return (
    <section className="py-8">
      <Container>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-text-primary">最新推荐</h2>
          <Link
            href="/category/life"
            className="text-sm text-accent hover:text-accent-hover flex items-center gap-1 transition-colors"
          >
            查看更多
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
    </section>
  );
}
