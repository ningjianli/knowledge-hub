'use client';

import { useState } from 'react';
import { Container } from '@/app/components/layout/Container';
import { CategoryHeader } from '@/app/sections/category/CategoryHeader';
import { SubCategoryFilter } from '@/app/sections/category/SubCategoryFilter';
import { ArticleSort } from '@/app/sections/category/ArticleSort';
import { ArticleCard } from '@/app/components/cards/ArticleCard';
import { EmptyState } from '@/app/components/shared/EmptyState';
import { getArticlesByCategory } from '@/app/data/articles';
import { categoryMap } from '@/app/lib/constants';
import { ArticleCategory, SortOrder } from '@/app/types';

interface CategoryPageClientProps {
  slug: string;
}

export default function CategoryPageClient({ slug }: CategoryPageClientProps) {
  const category = Object.values(categoryMap).find((c) => c.slug === slug);
  const allArticles = getArticlesByCategory(slug as ArticleCategory);

  const [activeSubCategory, setActiveSubCategory] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.LATEST);

  let filteredArticles = activeSubCategory
    ? allArticles.filter((a) => a.subCategory === activeSubCategory)
    : allArticles;

  if (sortOrder === SortOrder.LATEST) {
    filteredArticles = [...filteredArticles].sort(
      (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
    );
  } else if (sortOrder === SortOrder.POPULAR) {
    filteredArticles = [...filteredArticles].sort((a, b) => b.viewCount - a.viewCount);
  } else if (sortOrder === SortOrder.READING_TIME) {
    filteredArticles = [...filteredArticles].sort((a, b) => a.readingTime - b.readingTime);
  }

  if (!category) {
    return (
      <Container className="py-12">
        <EmptyState title="分类不存在" description="请返回首页浏览其他分类" />
      </Container>
    );
  }

  return (
    <main className="py-8">
      <Container>
        <CategoryHeader slug={slug} />
        <SubCategoryFilter
          subCategories={category.subCategories}
          activeSlug={activeSubCategory}
          onSelect={setActiveSubCategory}
        />
        <ArticleSort currentSort={sortOrder} onSortChange={setSortOrder} />
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </Container>
    </main>
  );
}
