import { ArticleCategory } from '@/app/types';

export const categories = [
  {
    id: 'cat-life',
    name: '生活',
    slug: ArticleCategory.LIFE,
    description: '居家技巧、效率方法、生活智慧',
    icon: 'Home',
    color: 'bg-life',
    colorLight: 'bg-life-light',
    textColor: 'text-life',
    borderColor: 'border-life',
    subCategories: [
      { id: 'sub-life-home', name: '居家技巧', slug: 'home-tips', articleCount: 0 },
      { id: 'sub-life-efficiency', name: '效率方法', slug: 'efficiency', articleCount: 0 },
      { id: 'sub-life-daily', name: '日常智慧', slug: 'daily-wisdom', articleCount: 0 },
    ],
    articleCount: 0,
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 'cat-finance',
    name: '理财',
    slug: ArticleCategory.FINANCE,
    description: '投资基础、资产配置、风险管理',
    icon: 'TrendingUp',
    color: 'bg-finance',
    colorLight: 'bg-finance-light',
    textColor: 'text-finance',
    borderColor: 'border-finance',
    subCategories: [
      { id: 'sub-finance-invest', name: '投资理财', slug: 'investment', articleCount: 0 },
      { id: 'sub-finance-asset', name: '资产配置', slug: 'asset-allocation', articleCount: 0 },
      { id: 'sub-finance-risk', name: '风险管理', slug: 'risk-management', articleCount: 0 },
    ],
    articleCount: 0,
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'cat-tech',
    name: '技术',
    slug: ArticleCategory.TECH,
    description: '编程开发、AI 工具、技术思维',
    icon: 'Code2',
    color: 'bg-tech',
    colorLight: 'bg-tech-light',
    textColor: 'text-tech',
    borderColor: 'border-tech',
    subCategories: [
      { id: 'sub-tech-programming', name: '编程开发', slug: 'programming', articleCount: 0 },
      { id: 'sub-tech-ai', name: 'AI 工具', slug: 'ai-tools', articleCount: 0 },
      { id: 'sub-tech-tools', name: '工具使用', slug: 'tools', articleCount: 0 },
    ],
    articleCount: 0,
    sortOrder: 3,
    isActive: true,
  },
  {
    id: 'cat-health',
    name: '健康',
    slug: ArticleCategory.HEALTH,
    description: '饮食营养、运动健身、心理健康',
    icon: 'Heart',
    color: 'bg-health',
    colorLight: 'bg-health-light',
    textColor: 'text-health',
    borderColor: 'border-health',
    subCategories: [
      { id: 'sub-health-diet', name: '饮食营养', slug: 'diet', articleCount: 0 },
      { id: 'sub-health-exercise', name: '运动健身', slug: 'exercise', articleCount: 0 },
      { id: 'sub-health-mental', name: '心理健康', slug: 'mental-health', articleCount: 0 },
    ],
    articleCount: 0,
    sortOrder: 4,
    isActive: true,
  },
];

export const SITE_CONFIG = {
  name: 'KnowledgeHub',
  tagline: '系统化获取高质量知识',
  description: 'KnowledgeHub 是一个面向大众用户的系统化知识聚合平台，涵盖生活、理财、技术、健康四大领域。',
  url: 'https://knowledgehub.example.com',
  ogImage: '/images/og-image.png',
  author: 'KnowledgeHub Team',
  keywords: ['知识', '学习', '生活', '理财', '技术', '健康', '知识库'],
};

export const NAV_LINKS = [
  { label: '首页', href: '/' },
  { label: '生活', href: '/category/life' },
  { label: '理财', href: '/category/finance' },
  { label: '技术', href: '/category/tech' },
  { label: '健康', href: '/category/health' },
];

export const ARTICLES_PER_PAGE = 9;

export const categoryMap: Record<ArticleCategory, typeof categories[0]> = {
  [ArticleCategory.LIFE]: categories[0],
  [ArticleCategory.FINANCE]: categories[1],
  [ArticleCategory.TECH]: categories[2],
  [ArticleCategory.HEALTH]: categories[3],
};
