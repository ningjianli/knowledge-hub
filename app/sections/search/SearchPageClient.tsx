'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Container } from '@/app/components/layout/Container';
import { Input } from '@/app/components/ui/input';
import { ArticleCard } from '@/app/components/cards/ArticleCard';
import { EmptyState } from '@/app/components/shared/EmptyState';
import { searchArticles } from '@/app/data/articles';
import { Search, X } from 'lucide-react';

export default function SearchPageClient() {
  const searchParams = useSearchParams();
  const initialKeyword = searchParams.get('keyword') || '';

  const [query, setQuery] = useState(initialKeyword);
  const [results, setResults] = useState(searchArticles(initialKeyword));

  useEffect(() => {
    setResults(searchArticles(query));
  }, [query]);

  return (
    <main className="py-8">
      <Container>
        <div className="max-w-2xl mx-auto mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-6">搜索</h1>
          <div className="relative">
            <Input
              type="text"
              placeholder="输入关键词搜索文章..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              icon={<Search className="w-4 h-4" />}
              className="text-lg py-3"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          {query && (
            <p className="text-sm text-text-tertiary mt-3">
              找到 {results.length} 篇与 &quot;{query}&quot; 相关的文章
            </p>
          )}
        </div>

        {query ? (
          results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {results.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="未找到相关文章"
              description={`尝试使用其他关键词，或浏览分类页面发现更多内容`}
            />
          )
        ) : (
          <EmptyState
            title="开始搜索"
            description="输入关键词，搜索生活、理财、技术、健康领域的知识文章"
          />
        )}
      </Container>
    </main>
  );
}
