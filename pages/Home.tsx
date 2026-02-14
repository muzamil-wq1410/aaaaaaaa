
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Shield, Zap, TrendingUp, Search } from 'lucide-react';
import { getArticles } from '../services/articleService';
import { Article, ArticleCategory } from '../types';

const Home: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    setArticles(getArticles());
  }, []);

  const filteredArticles = selectedCategory 
    ? articles.filter(a => a.category === selectedCategory)
    : articles;

  const scrollToTrends = () => {
    const element = document.getElementById('articles');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col">
      {/* Premium Hero */}
      <section className="relative pt-32 pb-32 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-blob"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-10">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-semibold text-slate-300">Intelligent SEO Protocol v3.0 (Thinking Mode)</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-8 tracking-tighter leading-[1.05]">
              Publish at the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-white to-purple-400">Speed of AI.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-400 mb-14 leading-relaxed max-w-2xl mx-auto">
              Transform high-intent keywords into authoritative editorial content that ranks #1. Engineered for modern search dominance with Pro Reasoning.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/login" className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-500 transition-all flex items-center justify-center group shadow-xl shadow-indigo-600/20">
                Launch Intelligence Studio
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button 
                onClick={scrollToTrends}
                className="w-full sm:w-auto px-10 py-5 bg-white/5 text-white font-bold rounded-2xl border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center"
              >
                <TrendingUp className="w-5 h-5 mr-2 text-indigo-400" />
                View Search Trends
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Feed */}
      <section id="articles" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Latest Intelligence</h2>
              <p className="text-slate-500 text-lg">Real-time reports generated and optimized across global niches.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setSelectedCategory(null)}
                className={`px-6 py-3 text-sm font-bold rounded-xl transition-all ${!selectedCategory ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
              >
                All Feed
              </button>
              {Object.values(ArticleCategory).map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-3 text-sm font-bold rounded-xl transition-all ${selectedCategory === cat ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {filteredArticles.map((article) => (
                <Link 
                  key={article.id} 
                  to={`/article/${article.seo.slug}`}
                  className="group block"
                >
                  <div className="bg-slate-50 rounded-[2.5rem] p-4 border border-slate-100 group-hover:bg-white group-hover:shadow-2xl group-hover:shadow-indigo-500/10 transition-all duration-500">
                    <div className="aspect-[16/10] relative overflow-hidden rounded-[1.8rem] mb-8 bg-slate-200">
                      <img 
                        src={article.imageUrl || `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800`} 
                        alt={article.title}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-6 left-6">
                        <span className="px-4 py-1.5 bg-white/95 backdrop-blur text-[10px] font-black text-indigo-600 rounded-full shadow-lg uppercase tracking-widest">
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <div className="px-4 pb-6">
                      <div className="flex items-center space-x-2 mb-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Optimized & Verified</span>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors leading-tight">
                        {article.title}
                      </h3>
                      <p className="text-slate-500 text-sm line-clamp-2 mb-8 leading-relaxed">
                        {article.seo.metaDescription}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                           <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600 border border-indigo-200">AI</div>
                           <span className="text-xs font-bold text-slate-600">Generated Report</span>
                        </div>
                        <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all">
                           <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto text-center py-32 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
              <Search className="w-16 h-16 text-slate-300 mx-auto mb-8" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">No Intel Available</h3>
              <p className="text-slate-500 mb-10 text-lg">Our AI agents are waiting for your instruction. Start publishing high-end content today.</p>
              <Link to="/login" className="inline-flex items-center px-10 py-5 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20">
                Start AI Studio
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
