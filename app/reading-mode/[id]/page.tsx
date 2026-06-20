import { MarkdownRenderer } from '@/app/components/content/MarkdownRenderer';
import { getArticleById, articles } from '@/app/data/articles';
import { EmptyState } from '@/app/components/shared/EmptyState';
import { ArrowLeft, X } from 'lucide-react';
import Link from 'next/link';

export function generateStaticParams() {
  return articles.map((article) => ({
    id: article.id,
  }));
}

export default function ReadingModePage({ params }: { params: { id: string } }) {
  const article = getArticleById(params.id);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <EmptyState title="文章不存在" description="请返回首页浏览其他文章" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="max-w-[720px] mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <Link
            href={`/article/${article.id}`}
            className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            返回文章
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-4 h-4" />
            关闭
          </Link>
        </div>
        <article>
          <h1 className="text-2xl md:text-3xl font-bold text-text-primary leading-tight mb-4">
            {article.title}
          </h1>
          <p className="text-text-secondary mb-6">{article.summary}</p>
          <MarkdownRenderer content={article.content} />
        </article>
      </div>
    </div>
  );
}
