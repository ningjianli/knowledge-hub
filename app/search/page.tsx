import { Suspense } from 'react';
import SearchPageClient from '@/app/sections/search/SearchPageClient';

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-8 text-center text-text-tertiary">加载中...</div>}>
      <SearchPageClient />
    </Suspense>
  );
}
