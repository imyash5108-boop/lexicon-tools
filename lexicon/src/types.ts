export type PageType =
  | 'home'
  | 'word-counter'
  | 'grammar-fixer'
  | 'paraphraser'
  | 'tone-changer'
  | 'summarizer'
  | 'blog'
  | 'about'
  | 'contact'
  | 'privacy-policy';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  content: string; // Fully written 800-word SEO article with headings and links
  seoTitle: string;
  seoDescription: string;
}

export interface WordStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  readingTime: number; // in minutes
  speakingTime: number; // in minutes
}

export interface SEOData {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType?: 'website' | 'article';
}
