
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArticleCategory, UserProfile, Article } from '../types';
import { generateSEOArticle, generateArticleImage } from '../services/geminiService';
import { saveArticle } from '../services/articleService';
import SEOPreview from '../components/SEOPreview';

interface CreateArticleProps {
  user: UserProfile;
}

const CreateArticle: React.FC<CreateArticleProps> = ({ user }) => {
  const [topic, setTopic] = useState('');
  const [category, setCategory] = useState<ArticleCategory>(ArticleCategory.ENTERTAINMENT);
  const [loading, setLoading] = useState(false);
  const [generatedArticle, setGeneratedArticle] = useState<any | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const articleData = await generateSEOArticle(topic, category);
      setGeneratedArticle(articleData);
      const img = await generateArticleImage(articleData.title);
      setImageUrl(img);
    } catch (error) {
      console.error(error);
      alert("Failed to generate article. Check your API key.");
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = () => {
    if (!generatedArticle) return;

    const newArticle: Article = {
      id: crypto.randomUUID(),
      title: generatedArticle.title,
      content: generatedArticle.content,
      category: category,
      authorId: user.id,
      createdAt: new Date().toISOString(),
      seo: generatedArticle.seo,
      imageUrl: imageUrl || `https://picsum.photos/seed/${Math.random()}/800/450`
    };

    saveArticle(newArticle);
    navigate('/dashboard');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Create Intelligence</h1>
        <p className="text-slate-500">Provide a topic and let Gemini handle the SEO, writing, and formatting.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl shadow-indigo-500/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Target Topic / Keyword</label>
            <input 
              type="text" 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. How to spot WhatsApp phishing scams"
              className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value as ArticleCategory)}
              className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all appearance-none bg-white"
            >
              {Object.values(ArticleCategory).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={loading || !topic}
          className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center space-x-3"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>AI Writing & Optimizing...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              <span>Generate SEO Article</span>
            </>
          )}
        </button>

        {generatedArticle && (
          <div className="mt-12 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">Final Article Review</h2>
              <div className="aspect-video w-full rounded-2xl bg-slate-100 overflow-hidden">
                <img src={imageUrl || ''} alt="Preview" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl">
                <h1 className="text-3xl font-extrabold text-slate-900 mb-6">{generatedArticle.title}</h1>
                <div className="prose prose-slate max-w-none">
                  {generatedArticle.content.split('\n').map((line: string, i: number) => (
                    <p key={i} className="mb-4 text-slate-700 leading-relaxed">{line}</p>
                  ))}
                </div>
              </div>
            </div>

            <SEOPreview seo={generatedArticle.seo} />

            <div className="flex space-x-4">
              <button 
                onClick={handlePublish}
                className="flex-grow py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-600/20"
              >
                Publish Now
              </button>
              <button 
                onClick={() => setGeneratedArticle(null)}
                className="px-8 py-4 bg-white text-slate-600 font-bold rounded-xl border border-slate-200 hover:bg-slate-50 transition-all"
              >
                Discard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateArticle;
