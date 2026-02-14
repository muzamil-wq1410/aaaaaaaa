
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  CheckCircle2, 
  Layout, 
  ArrowLeft, 
  RefreshCw, 
  Edit3,
  TrendingUp,
  Award,
  Zap,
  Eye,
  Settings2,
  ListRestart,
  MessageSquare,
  Search,
  Send,
  X,
  Plus,
  Minimize2,
  ExternalLink,
  BrainCircuit
} from 'lucide-react';
import { ArticleCategory, UserProfile, Article, ArticleTone, ChatMessage } from '../types';
import { generateSEOArticle, generateArticleImage, refineSection, brainstormTopics, researchTrends, startAssistantChat } from '../services/geminiService';
import { saveArticle } from '../services/articleService';
import SEOPreview from '../components/SEOPreview';

interface CreateArticleProps {
  user: UserProfile;
}

const CreateArticle: React.FC<CreateArticleProps> = ({ user }) => {
  const [topic, setTopic] = useState('');
  const [category, setCategory] = useState<ArticleCategory>(ArticleCategory.TECHNOLOGY);
  const [tone, setTone] = useState<ArticleTone>(ArticleTone.PROFESSIONAL);
  const [loading, setLoading] = useState(false);
  const [generatedArticle, setGeneratedArticle] = useState<any | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isRefining, setIsRefining] = useState(false);
  const [brainstormSuggestions, setBrainstormSuggestions] = useState<string[]>([]);
  const [brainstormLoading, setBrainstormLoading] = useState(false);
  
  // Assistant Chat States
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatSessionRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Trend States
  const [trends, setTrends] = useState<{ text: string, sources: any[] } | null>(null);
  const [isResearching, setIsResearching] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const articleData = await generateSEOArticle(topic, category, tone);
      setGeneratedArticle(articleData);
      const img = await generateArticleImage(articleData.title, category);
      setImageUrl(img);
      // Initialize chat session once article is generated
      chatSessionRef.current = startAssistantChat(articleData.title);
      setChatMessages([{ role: 'model', text: `I've drafted your article on "${articleData.title}". How can I help you refine it?` }]);
    } catch (error) {
      console.error(error);
      alert("AI Protocol Error. Please check your connection or quota.");
    } finally {
      setLoading(false);
    }
  };

  const handleBrainstorm = async () => {
    if (!category) return;
    setBrainstormLoading(true);
    try {
      const suggestions = await brainstormTopics(category);
      setBrainstormSuggestions(suggestions);
    } catch (e) {
      console.error(e);
    } finally {
      setBrainstormLoading(false);
    }
  };

  const handleResearch = async () => {
    if (!topic) return;
    setIsResearching(true);
    setTrends(null);
    try {
      const results = await researchTrends(topic);
      setTrends(results);
    } catch (e) {
      console.error(e);
      alert("Failed to reach search nodes. Try again.");
    } finally {
      setIsResearching(false);
    }
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!chatInput.trim() || !chatSessionRef.current) return;

    const userMsg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsChatLoading(true);

    try {
      const response = await chatSessionRef.current.sendMessage({ message: userMsg });
      setChatMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleRefine = async (instruction: string) => {
    if (!generatedArticle) return;
    setIsRefining(true);
    try {
      const refined = await refineSection(generatedArticle.content, instruction);
      setGeneratedArticle({ ...generatedArticle, content: refined });
    } finally {
      setIsRefining(false);
    }
  };

  const handlePublish = () => {
    if (!generatedArticle) return;
    const newArticle: Article = {
      id: crypto.randomUUID(),
      title: generatedArticle.title,
      content: generatedArticle.content,
      category,
      tone,
      authorId: user.id,
      createdAt: new Date().toISOString(),
      seo: generatedArticle.seo,
      imageUrl: imageUrl || `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200`
    };
    saveArticle(newArticle);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative overflow-hidden">
      {/* Studio Bar */}
      <header className="h-20 glass sticky top-0 z-[60] border-b border-slate-200 px-8 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <button onClick={() => navigate(-1)} className="p-3 hover:bg-slate-100 rounded-2xl text-slate-500 transition-all">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="h-8 w-px bg-slate-200"></div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">Intelligence Studio</h1>
            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-[0.2em]">Connected to Gemini 3 Pro (Deep Thinking)</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {generatedArticle && (
            <div className="hidden lg:flex items-center space-x-6 mr-8">
              <div className="text-right">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SEO Health</div>
                <div className="text-sm font-black text-indigo-600">{generatedArticle.seo.score}% Corrected</div>
              </div>
              <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full transition-all duration-1000" style={{ width: `${generatedArticle.seo.score}%` }}></div>
              </div>
            </div>
          )}
          {generatedArticle && (
            <button 
              onClick={() => setIsAssistantOpen(!isAssistantOpen)}
              className={`p-3 rounded-xl transition-all ${isAssistantOpen ? 'bg-indigo-600 text-white shadow-indigo-600/30' : 'bg-white text-indigo-600 border border-indigo-100 hover:bg-indigo-50 shadow-sm'} flex items-center shadow-lg`}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="ml-2 text-xs font-bold uppercase tracking-widest hidden sm:inline">AI Assistant</span>
            </button>
          )}
          {generatedArticle && (
            <button 
              onClick={handlePublish}
              className="px-8 py-3 bg-indigo-600 text-white text-sm font-bold rounded-2xl hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20"
            >
              Deploy Intelligence
            </button>
          )}
        </div>
      </header>

      <div className="flex-grow flex flex-col lg:flex-row h-[calc(100vh-80px)] overflow-hidden">
        {/* Left Sidebar - Config */}
        <aside className="w-full lg:w-[400px] border-r border-slate-200 bg-white overflow-y-auto p-8 custom-scrollbar">
          <div className="space-y-10">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center">
                  <Settings2 className="w-4 h-4 mr-2 text-indigo-600" />
                  Configuration
                </h2>
                <button 
                  onClick={handleBrainstorm} 
                  className="text-[10px] font-black text-indigo-600 hover:text-indigo-700 uppercase tracking-widest flex items-center"
                >
                  <ListRestart className={`w-3 h-3 mr-1 ${brainstormLoading ? 'animate-spin' : ''}`} />
                  Brainstorm
                </button>
              </div>

              {brainstormSuggestions.length > 0 && (
                <div className="mb-6 p-4 bg-indigo-50 rounded-2xl border border-indigo-100 animate-in fade-in slide-in-from-top-2">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-3">Trending Ideas</span>
                  <div className="space-y-2">
                    {brainstormSuggestions.map((s, i) => (
                      <button 
                        key={i} 
                        onClick={() => setTopic(s)}
                        className="w-full text-left text-xs p-2.5 rounded-xl hover:bg-white text-slate-600 transition-all border border-transparent hover:border-indigo-100"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subject / Keywords</label>
                    <button 
                      onClick={handleResearch}
                      disabled={!topic || isResearching}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-700 uppercase tracking-widest flex items-center disabled:text-slate-300"
                    >
                      <Search className={`w-3 h-3 mr-1 ${isResearching ? 'animate-pulse' : ''}`} />
                      {isResearching ? 'Reasoning...' : 'Deep Intel'}
                    </button>
                  </div>
                  <textarea 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Enter keywords or a general topic..."
                    className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all text-sm h-32 resize-none"
                  />
                </div>

                {trends && (
                   <div className="p-5 bg-slate-950 rounded-2xl text-white shadow-xl animate-in zoom-in-95">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Live Search Insights</span>
                        <button onClick={() => setTrends(null)}><X className="w-3 h-3" /></button>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed mb-4">{trends.text}</p>
                      <div className="space-y-2">
                        {trends.sources.map((src, i) => (
                          src.web && (
                            <a key={i} href={src.web.uri} target="_blank" rel="noopener" className="flex items-center text-[10px] font-bold text-indigo-300 hover:text-white truncate">
                              <ExternalLink className="w-3 h-3 mr-2 shrink-0" />
                              {src.web.title}
                            </a>
                          )
                        ))}
                      </div>
                   </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Niche</label>
                    <select 
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ArticleCategory)}
                      className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold"
                    >
                      {Object.values(ArticleCategory).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Editorial Tone</label>
                    <select 
                      value={tone}
                      onChange={(e) => setTone(e.target.value as ArticleTone)}
                      className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold"
                    >
                      {Object.values(ArticleTone).map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <button 
                  onClick={handleGenerate}
                  disabled={loading || !topic}
                  className="w-full py-5 bg-slate-950 text-white font-bold rounded-2xl hover:bg-slate-900 disabled:bg-slate-300 transition-all flex items-center justify-center space-x-3 group shadow-xl"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Reasoning & Drafting...</span>
                    </>
                  ) : (
                    <>
                      <BrainCircuit className="w-5 h-5 group-hover:scale-125 transition-transform text-indigo-400" />
                      <span>Think & Generate</span>
                    </>
                  )}
                </button>
              </div>
            </section>

            {generatedArticle && (
              <section className="pt-8 border-t border-slate-100 space-y-6">
                 <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center">
                    <TrendingUp className="w-4 h-4 mr-2 text-indigo-600" />
                    SEO Optimization
                 </h2>
                 <SEOPreview seo={generatedArticle.seo} />
              </section>
            )}
          </div>
        </aside>

        {/* Main Editor - Workspace */}
        <main className="flex-grow bg-slate-100 p-8 lg:p-12 overflow-y-auto custom-scrollbar relative">
          {!generatedArticle && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto">
               <div className="w-24 h-24 bg-white rounded-[2rem] shadow-xl flex items-center justify-center mb-10 text-indigo-600">
                  <Zap className="w-10 h-10 fill-indigo-600" />
               </div>
               <h3 className="text-3xl font-black text-slate-900 mb-6 tracking-tight leading-tight">Your Intelligence Studio is Ready.</h3>
               <p className="text-slate-500 text-lg mb-10">ArticlyAI is now using Gemini 3 Pro reasoning to handle your most complex editorial needs.</p>
               <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                     <div className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-2">Think First</div>
                     <p className="text-sm text-slate-500">Models plan SEO before writing</p>
                  </div>
                  <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                     <div className="text-xs font-black text-green-600 uppercase tracking-widest mb-2">Search Grounded</div>
                     <p className="text-sm text-slate-500">Live web data validation</p>
                  </div>
               </div>
            </div>
          )}

          {loading && (
            <div className="h-full flex flex-col items-center justify-center text-center">
               <div className="relative mb-10">
                  <div className="w-24 h-24 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                     <BrainCircuit className="w-8 h-8 text-indigo-600 animate-pulse" />
                  </div>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 text-[10px] font-bold text-indigo-600 uppercase tracking-widest text-center animate-pulse">
                     Pro Reasoning Active
                  </div>
               </div>
               <h3 className="text-2xl font-black text-slate-900 mb-4">Analyzing Content Nuance...</h3>
               <p className="text-slate-500 max-w-xs mx-auto">This takes a moment longer because our AI is performing deep search planning for maximum ranking potential.</p>
            </div>
          )}

          {generatedArticle && (
            <div className="max-w-4xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-10 duration-1000">
              <div className="bg-white rounded-[3.5rem] shadow-2xl overflow-hidden border border-slate-200">
                {/* Visual Header */}
                <div className="aspect-[21/9] w-full relative group">
                  <img src={imageUrl || ''} alt="Report Header" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                  <div className="absolute bottom-12 left-12 right-12">
                     <div className="flex items-center space-x-3 mb-6">
                        <span className="px-4 py-1.5 bg-indigo-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-xl shadow-indigo-600/20">{category}</span>
                        <span className="px-4 py-1.5 bg-white/20 backdrop-blur text-white text-[10px] font-black rounded-full uppercase tracking-widest">{tone} Mode</span>
                     </div>
                     <h1 className="text-5xl font-black text-white leading-[1.1] tracking-tighter">{generatedArticle.title}</h1>
                  </div>
                </div>

                {/* Editor Surface */}
                <div className="p-12 lg:p-20 relative">
                   {/* AI Refiner Widget */}
                   <div className="flex flex-wrap items-center gap-3 mb-16 p-4 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
                      <div className="flex items-center px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest border-r border-slate-200 mr-2">
                         <Sparkles className="w-3 h-3 mr-2 text-indigo-600" />
                         Refine Sector
                      </div>
                      <button 
                        onClick={() => handleRefine("Make this content highly engaging, witty, and viral-ready")} 
                        className="px-5 py-2.5 bg-white border border-slate-200 text-[10px] font-bold rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-all uppercase tracking-widest"
                      >
                         Viral Polish
                      </button>
                      <button 
                        onClick={() => handleRefine("Rewrite this to be more authoritative, academic and professional")} 
                        className="px-5 py-2.5 bg-white border border-slate-200 text-[10px] font-bold rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-all uppercase tracking-widest"
                      >
                         Professional Audit
                      </button>
                      <button 
                        onClick={() => handleRefine("Simplify the language for a general audience but keep it informative")} 
                        className="px-5 py-2.5 bg-white border border-slate-200 text-[10px] font-bold rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-all uppercase tracking-widest"
                      >
                         Simplify Flow
                      </button>
                   </div>

                   {isRefining && (
                      <div className="absolute inset-0 z-10 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in duration-300">
                         <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-indigo-600/40 animate-bounce">
                            <Edit3 className="w-8 h-8 text-white" />
                         </div>
                         <h4 className="text-xl font-black text-slate-900 mb-2">AI Refining Active</h4>
                         <p className="text-slate-500 font-medium">Re-writing intelligence for selected sector...</p>
                      </div>
                   )}

                   <div className="prose prose-xl prose-slate max-w-none">
                      {generatedArticle.content.split('\n').map((para: string, i: number) => (
                        para.trim() ? <p key={i} className="mb-10 text-slate-700 leading-relaxed font-medium">{para}</p> : <br key={i} />
                      ))}
                   </div>
                </div>
              </div>

              {/* Meta Context */}
              <div className="mt-12 flex items-center justify-between p-10 bg-indigo-600 rounded-[3rem] text-white shadow-2xl shadow-indigo-600/30">
                 <div>
                    <h4 className="text-2xl font-black mb-2">Final Review</h4>
                    <p className="text-indigo-100 font-medium">Content is optimized for {generatedArticle.seo.keywords.length} core search entities.</p>
                 </div>
                 <button onClick={handlePublish} className="px-10 py-5 bg-white text-indigo-600 font-black rounded-2xl hover:bg-slate-50 transition-all shadow-xl">
                    Deploy Report Now
                 </button>
              </div>
            </div>
          )}
        </main>

        {/* AI Assistant Sidebar Panel */}
        <aside className={`fixed top-20 right-0 bottom-0 w-full md:w-[450px] bg-white border-l border-slate-200 z-[70] shadow-2xl transition-transform duration-500 ease-in-out ${isAssistantOpen ? 'translate-x-0' : 'translate-x-full'}`}>
           <div className="h-full flex flex-col">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                 <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
                       <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                       <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Writing Co-pilot</h3>
                       <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest flex items-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse"></div>
                          Online & Ready
                       </p>
                    </div>
                 </div>
                 <button onClick={() => setIsAssistantOpen(false)} className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 transition-all">
                    <Minimize2 className="w-5 h-5" />
                 </button>
              </div>

              <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-6 custom-scrollbar bg-white">
                 {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                       <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/10' : 'bg-slate-100 text-slate-700 border border-slate-200'}`}>
                          {msg.text}
                       </div>
                    </div>
                 ))}
                 {isChatLoading && (
                    <div className="flex justify-start">
                       <div className="bg-slate-100 border border-slate-200 p-4 rounded-2xl flex items-center space-x-2">
                          <div className="w-1 h-1 bg-indigo-600 rounded-full animate-bounce"></div>
                          <div className="w-1 h-1 bg-indigo-600 rounded-full animate-bounce delay-75"></div>
                          <div className="w-1 h-1 bg-indigo-600 rounded-full animate-bounce delay-150"></div>
                       </div>
                    </div>
                 )}
              </div>

              <div className="p-6 border-t border-slate-100 bg-white">
                 <div className="flex flex-wrap gap-2 mb-4">
                    <button 
                      onClick={() => setChatInput("Suggest 3 better headlines for this article")}
                      className="text-[10px] font-bold px-3 py-1.5 bg-slate-50 text-slate-500 border border-slate-200 rounded-lg hover:border-indigo-200 hover:text-indigo-600 transition-all"
                    >
                       Headline Ideas
                    </button>
                    <button 
                      onClick={() => setChatInput("Write an engaging introduction for this topic")}
                      className="text-[10px] font-bold px-3 py-1.5 bg-slate-50 text-slate-500 border border-slate-200 rounded-lg hover:border-indigo-200 hover:text-indigo-600 transition-all"
                    >
                       Intro Generation
                    </button>
                    <button 
                      onClick={() => setChatInput("Check for any grammar errors and fix them")}
                      className="text-[10px] font-bold px-3 py-1.5 bg-slate-50 text-slate-500 border border-slate-200 rounded-lg hover:border-indigo-200 hover:text-indigo-600 transition-all"
                    >
                       Grammar Audit
                    </button>
                 </div>
                 <form onSubmit={handleSendMessage} className="relative">
                    <input 
                       value={chatInput}
                       onChange={(e) => setChatInput(e.target.value)}
                       placeholder="Ask the co-pilot anything..."
                       className="w-full px-5 py-4 pr-14 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all text-sm"
                    />
                    <button 
                       type="submit"
                       disabled={!chatInput.trim() || isChatLoading}
                       className="absolute right-3 top-3 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 disabled:bg-slate-300 transition-all"
                    >
                       <Send className="w-4 h-4" />
                    </button>
                 </form>
              </div>
           </div>
        </aside>
      </div>
    </div>
  );
};

export default CreateArticle;
