import { Container } from '@/app/components/layout/Container';
import { ArticleHeader } from '@/app/sections/article/ArticleHeader';
import { MarkdownRenderer } from '@/app/components/content/MarkdownRenderer';
import { TableOfContents } from '@/app/components/content/TableOfContents';
import { RelatedArticles } from '@/app/sections/article/RelatedArticles';
import { ArticleActions } from '@/app/sections/article/ArticleActions';
import { EmptyState } from '@/app/components/shared/EmptyState';
import { getArticleById, articles } from '@/app/data/articles';

export function generateStaticParams() {
  return articles.map((article) => ({
    id: article.id,
  }));
}

export default function ArticlePage({ params }: { params: { id: string } }) {
  const article = getArticleById(params.id);

  if (!article) {
    return (
      <Container className="py-12">
        <EmptyState title="文章不存在" description="请返回首页浏览其他文章" />
      </Container>
    );
  }

  return (
    <main className="py-8">
      <Container>
        <div className="max-w-[680px] mx-auto lg:max-w-none lg:mx-0">
          <div className="lg:grid lg:grid-cols-[1fr_200px] lg:gap-12">
            <div>
              <ArticleHeader article={article} />
              <div className="lg:hidden mb-6">
                <TableOfContents toc={article.toc} />
              </div>
              <MarkdownRenderer content={article.content} />
              <ArticleActions />
              <RelatedArticles article={article} />
            </div>
            <div className="hidden lg:block">
              <TableOfContents toc={article.toc} />
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
