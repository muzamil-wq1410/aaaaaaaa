
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getArticleBySlug } from '../services/articleService';
import { subscribeEmail, isSubscribed } from '../services/subscriptionService';
import { Article, UserProfile } from '../types';
import { CheckCircle2, Mail, Send, Share2, ArrowLeft, X } from 'lucide-react';

const ArticleView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | undefined>(undefined);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showSubModal, setShowSubModal] = useState(false);
  const [subEmail, setSubEmail] = useState('');
  const [subSuccess, setSubSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (slug) {
      setArticle(getArticleBySlug(slug));
    }
    const savedUser = localStorage.getItem('articly_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      // If user is logged in, check if they are already subbed
      if (isSubscribed(parsedUser.email)) {
        setSubSuccess(true);
      }
    }
  }, [slug]);

  const handleSubscribeClick = () => {
    if (user) {
      handleSubscribe(user.email);
    } else {
      setShowSubModal(true);
    }
  };

  const handleSubscribe = async (email: string) => {
    if (!email) return;
    setIsProcessing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    subscribeEmail(email);
    setSubSuccess(true);
    setIsProcessing(false);
    setTimeout(() => setShowSubModal(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article?.title,
        text: article?.seo.metaDescription,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
        <h1 className="text-4xl font-black text-slate-950 mb-4 tracking-tighter">404 - Intelligence Missing</h1>
        <p className="text-slate-500 mb-8 font-medium">This report has either been archived or never existed in this sector.</p>
        <Link to="/" className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 transition-all">
          Return to Hub
        </Link>
      </div>
    );
  }

  return (
    <article className="pb-24 bg-slate-50 min-h-screen">
      {/* Article Header */}
      <div className="w-full bg-slate-950 text-white py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={article.imageUrl} alt="" className="w-full h-full object-cover blur-3xl scale-110" />
        </div>
        <div className="container mx-auto max-w-4xl relative z-10 text-center">
          <Link to="/" className="inline-flex items-center text-indigo-400 font-bold mb-10 hover:text-indigo-300 transition-colors uppercase tracking-widest text-xs">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Intelligence Feed
          </Link>
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className="px-4 py-1.5 bg-indigo-600 text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg shadow-indigo-600/30">
              {article.category}
            </span>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">
              {new Date(article.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter leading-[1.05]">
            {article.title}
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 -mt-20 relative z-20">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-200">
          <div className="aspect-video w-full overflow-hidden">
            <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-8 md:p-16">
            <div className="prose prose-xl prose-slate max-w-none mb-16">
              {article.content.split('\n').map((para, i) => (
                para.trim() ? <p key={i} className="mb-8 text-slate-700 leading-relaxed font-medium">{para}</p> : <br key={i} />
              ))}
            </div>

            <div className="pt-12 border-t border-slate-100">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Semantic Context & SEO Metadata</h4>
              <div className="flex flex-wrap gap-3">
                {article.seo.keywords.map((kw, i) => (
                  <span key={i} className="px-5 py-2.5 bg-slate-50 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 hover:border-indigo-200 hover:text-indigo-600 transition-all cursor-default">
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-3xl font-black text-slate-950 mb-8 tracking-tight">Found this report useful?</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <button 
                onClick={handleShare}
                className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white font-bold rounded-[1.5rem] shadow-2xl shadow-indigo-600/30 hover:bg-indigo-500 transition-all flex items-center justify-center"
             >
                <Share2 className="w-5 h-5 mr-3" />
                Share Report
             </button>
             <button 
                onClick={handleSubscribeClick}
                disabled={subSuccess && !showSubModal}
                className={`w-full sm:w-auto px-10 py-5 font-bold rounded-[1.5rem] border transition-all flex items-center justify-center ${
                  subSuccess 
                    ? 'bg-green-50 border-green-200 text-green-600' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
             >
                {subSuccess ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 mr-3" />
                    Subscribed
                  </>
                ) : (
                  <>
                    <Mail className="w-5 h-5 mr-3" />
                    Subscribe for Updates
                  </>
                )}
             </button>
          </div>
        </div>
      </div>

      {/* Subscription Modal */}
      {showSubModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setShowSubModal(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setShowSubModal(false)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-600">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-950 mb-2 tracking-tight">Stay ahead of the curve.</h3>
              <p className="text-slate-500 font-medium">Join 50,000+ publishers receiving weekly SEO intelligence directly in their inbox.</p>
            </div>

            {subSuccess ? (
              <div className="bg-green-50 border border-green-100 rounded-2xl p-6 text-center animate-in fade-in slide-in-from-bottom-2">
                <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto mb-4" />
                <h4 className="font-black text-green-900 mb-1">Success!</h4>
                <p className="text-green-700 text-sm font-medium">You've been added to our priority dispatch list.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="email" 
                    placeholder="Enter your email address"
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all font-medium text-sm"
                  />
                </div>
                <button 
                  onClick={() => handleSubscribe(subEmail)}
                  disabled={!subEmail || isProcessing}
                  className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 disabled:bg-slate-300 transition-all flex items-center justify-center space-x-3"
                >
                  {isProcessing ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Secure Priority Access</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-[10px] text-slate-400 text-center font-bold uppercase tracking-widest mt-6">
                  Zero spam. Just pure editorial intelligence.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
};

export default ArticleView;
