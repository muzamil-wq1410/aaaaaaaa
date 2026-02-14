
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getArticleBySlug } from '../services/articleService';
import { Article } from '../types';

const ArticleView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | undefined>(undefined);

  useEffect(() => {
    if (slug) {
      setArticle(getArticleBySlug(slug));
    }
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">404 - Intelligence Missing</h1>
        <p className="text-slate-500 mb-8">This article has either been archived or never existed.</p>
        <Link to="/" className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl">Back to Home</Link>
      </div>
    );
  }

  return (
    <article className="pb-24">
      {/* Article Header */}
      <div className="w-full bg-slate-900 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={article.imageUrl} alt="" className="w-full h-full object-cover blur-3xl scale-110" />
        </div>
        <div className="container mx-auto max-w-4xl relative z-10 text-center">
          <Link to="/" className="inline-flex items-center text-indigo-400 font-bold mb-8 hover:text-indigo-300 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Intelligence Feed
          </Link>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <span className="px-3 py-1 bg-indigo-600 text-xs font-bold rounded-full">{article.category}</span>
            <span className="text-slate-400 text-sm">{new Date(article.createdAt).toLocaleDateString()}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight leading-tight">
            {article.title}
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 -mt-16 relative z-20">
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
          <div className="aspect-video w-full overflow-hidden">
            <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-8 md:p-12">
            <div className="prose prose-lg prose-slate max-w-none">
              {article.content.split('\n').map((para, i) => (
                para.trim() ? <p key={i} className="mb-6 text-slate-700 leading-relaxed text-lg">{para}</p> : <br key={i} />
              ))}
            </div>

            <div className="mt-16 pt-8 border-t border-slate-100">
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">SEO Keywords & Context</h4>
              <div className="flex flex-wrap gap-3">
                {article.seo.keywords.map((kw, i) => (
                  <span key={i} className="px-4 py-2 bg-slate-100 text-slate-600 text-sm font-medium rounded-xl border border-slate-200">
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Found this insightful?</h3>
          <div className="flex items-center justify-center space-x-4">
             <button className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20">Share Article</button>
             <button className="px-6 py-3 bg-white text-slate-600 font-bold border border-slate-200 rounded-xl">Subscribe for Updates</button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ArticleView;
