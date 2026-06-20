export enum ArticleStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

export enum ArticleCategory {
  LIFE = 'life',
  FINANCE = 'finance',
  TECH = 'tech',
  HEALTH = 'health',
}

export enum SortOrder {
  LATEST = 'latest',
  POPULAR = 'popular',
  READING_TIME = 'reading_time',
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio?: string;
  socialLinks?: {
    twitter?: string;
    github?: string;
    website?: string;
  };
  articleCount: number;
}

export interface SubCategory {
  id: string;
  name: string;
  slug: string;
  articleCount: number;
}

export interface Category {
  id: string;
  name: string;
  slug: ArticleCategory;
  description: string;
  icon: string;
  coverImage?: string;
  color: string;
  colorLight: string;
  textColor?: string;
  borderColor?: string;
  subCategories: SubCategory[];
  articleCount: number;
  sortOrder: number;
  isActive: boolean;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  color?: string;
  articleCount: number;
}

export interface TableOfContentsItem {
  id: string;
  text: string;
  level: number;
  children?: TableOfContentsItem[];
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: ArticleCategory;
  subCategory?: string;
  tags: string[];
  publishDate: string;
  readingTime: number;
  author: Author;
  coverImage?: string;
  isFeatured: boolean;
  viewCount: number;
  likeCount: number;
  bookmarkCount: number;
  status: ArticleStatus;
  createdAt: string;
  updatedAt: string;
  seoTitle?: string;
  seoDescription?: string;
  toc: TableOfContentsItem[];
}

export interface ArticleListQuery {
  category?: ArticleCategory;
  subCategory?: string;
  tags?: string[];
  sort?: SortOrder;
  page?: number;
  limit?: number;
  keyword?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export type Theme = 'light' | 'dark' | 'system';
