
export enum ArticleCategory {
  ENTERTAINMENT = 'Entertainment',
  WHATSAPP = 'WhatsApp',
  SOCIAL_MEDIA = 'Social Media',
  SCAM = 'Scam'
}

export interface SEOData {
  title: string;
  metaDescription: string;
  keywords: string[];
  slug: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  category: ArticleCategory;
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
