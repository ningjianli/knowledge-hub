import CategoryPageClient from '@/app/sections/category/CategoryPageClient';
import { categoryMap } from '@/app/lib/constants';

export function generateStaticParams() {
  return Object.values(categoryMap).map((category) => ({
    slug: category.slug,
  }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  return <CategoryPageClient slug={params.slug} />;
}
