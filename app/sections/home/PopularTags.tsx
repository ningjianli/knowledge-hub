import { Container } from '@/app/components/layout/Container';
import { Tag } from '@/app/components/shared/Tag';
import { getAllTags } from '@/app/data/articles';

export function PopularTags() {
  const tags = getAllTags().slice(0, 20);

  return (
    <section className="py-8">
      <Container>
        <h2 className="text-xl md:text-2xl font-semibold text-text-primary mb-6">热门标签</h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag.slug} name={tag.name} count={tag.count} />
          ))}
        </div>
      </Container>
    </section>
  );
}
