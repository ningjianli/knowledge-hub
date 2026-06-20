import { Container } from './Container';
import { SITE_CONFIG } from '@/app/lib/constants';

export function Footer() {
  return (
    <footer className="border-t border-border mt-16">
      <Container className="py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-text-secondary text-sm">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. 系统化获取高质量知识。
          </div>
          <div className="flex gap-6 text-sm text-text-secondary">
            <a href="#" className="hover:text-accent transition-colors">关于我们</a>
            <a href="#" className="hover:text-accent transition-colors">内容指南</a>
            <a href="#" className="hover:text-accent transition-colors">隐私政策</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
