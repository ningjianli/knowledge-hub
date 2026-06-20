'use client';

import { HeroBanner } from '@/app/sections/home/HeroBanner';
import { CategoryGrid } from '@/app/sections/home/CategoryGrid';
import { FeaturedArticles } from '@/app/sections/home/FeaturedArticles';
import { PopularTags } from '@/app/sections/home/PopularTags';

export default function HomePage() {
  return (
    <main>
      <HeroBanner />
      <CategoryGrid />
      <FeaturedArticles />
      <PopularTags />
    </main>
  );
}
