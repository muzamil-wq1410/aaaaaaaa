
import { Article, ArticleCategory } from "../types";

// Note: In a real app, you would use createClient from '@supabase/supabase-js'
// and perform database queries here. We will use localStorage to mock this.

const STORAGE_KEY = 'articly_articles';

export const getArticles = (): Article[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveArticle = (article: Article): void => {
  const articles = getArticles();
  articles.unshift(article);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
};

export const getArticleBySlug = (slug: string): Article | undefined => {
  return getArticles().find(a => a.seo.slug === slug);
};

export const getArticlesByCategory = (category: ArticleCategory): Article[] => {
  return getArticles().filter(a => a.category === category);
};
