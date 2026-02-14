
export enum ArticleCategory {
  ENTERTAINMENT = 'Entertainment',
  WHATSAPP = 'WhatsApp',
  SOCIAL_MEDIA = 'Social Media',
  SCAM = 'Scam',
  TECHNOLOGY = 'Technology',
  FINANCE = 'Finance'
}

export enum ArticleTone {
  PROFESSIONAL = 'Professional',
  CONVERSATIONAL = 'Conversational',
  WITTY = 'Witty',
  DATA_DRIVEN = 'Data-Driven'
}

export interface SEOData {
  title: string;
  metaDescription: string;
  keywords: string[];
  slug: string;
  score: number;
  trendingInsights?: string[];
  sources?: Array<{ web: { uri: string; title: string } }>;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  category: ArticleCategory;
  tone: ArticleTone;
  authorId: string;
  createdAt: string;
  seo: SEOData;
  imageUrl?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
}
