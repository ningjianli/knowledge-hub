import { Container } from '@/app/components/layout/Container';
import { SITE_CONFIG } from '@/app/lib/constants';

export function HeroBanner() {
  return (
    <section className="py-16 md:py-20 text-center">
      <Container>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight mb-4">
          {SITE_CONFIG.tagline}
        </h1>
        <p className="text-base md:text-lg text-text-secondary max-w-xl mx-auto leading-relaxed">
          {SITE_CONFIG.description}
        </p>
      </Container>
    </section>
  );
}
