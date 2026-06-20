import { categories } from '@/app/lib/constants';
import { CategoryCard } from '@/app/components/cards/CategoryCard';
import { Container } from '@/app/components/layout/Container';

export function CategoryGrid() {
  return (
    <section className="py-8">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
}
