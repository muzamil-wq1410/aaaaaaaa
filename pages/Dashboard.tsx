
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
// Added missing TrendingUp icon to the import list
import { Sparkles, PlusCircle, LayoutDashboard, Eye, Search, MoreVertical, ExternalLink, TrendingUp } from 'lucide-react';
import { getArticles } from '../services/articleService';
import { Article, UserProfile } from '../types';

interface DashboardProps {
  user: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  
  useEffect(() => {
    setArticles(getArticles().filter(a => a.authorId === user.id));
  }, [user.id]);

  const data = [
    { name: 'Mon', views: 2400 },
    { name: 'Tue', views: 3200 },
    { name: 'Wed', views: 4800 },
    { name: 'Thu', views: 4100 },
    { name: 'Fri', views: 5600 },
    { name: 'Sat', views: 3900 },
    { name: 'Sun', views: 4200 },
  ];

  return (
    <div className="container mx-auto px-6 py-16 max-w-7xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-16 gap-8">
        <div>
          <h1 className="text-4xl font-black text-slate-950 tracking-tight mb-2">Systems Console</h1>
          <p className="text-slate-500 font-medium">Monitoring SEO performance for {user.fullName}.</p>
        </div>
        <Link to="/create" className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20">
          <PlusCircle className="w-5 h-5 mr-2" />
          Create New Intelligence
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Total Index</div>
             <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600"><LayoutDashboard className="w-4 h-4" /></div>
          </div>
          <div className="text-4xl font-black text-slate-950 mb-2">{articles.length}</div>
          <p className="text-xs font-bold text-green-600 flex items-center">
             <TrendingUp className="w-3 h-3 mr-1" /> +12% from last cycle
          </p>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Search Reach</div>
             <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600"><Eye className="w-4 h-4" /></div>
          </div>
          <div className="text-4xl font-black text-slate-950 mb-2">128.4k</div>
          <p className="text-xs font-bold text-indigo-600 flex items-center">
             <TrendingUp className="w-3 h-3 mr-1" /> +24% impressions
          </p>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">AI Optimization</div>
             <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600"><Sparkles className="w-4 h-4" /></div>
          </div>
          <div className="text-4xl font-black text-slate-950 mb-2">94%</div>
          <p className="text-xs font-bold text-slate-400">Average Efficiency Score</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
        <div className="lg:col-span-8 bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <h3 className="text-xl font-black text-slate-950 mb-10 flex items-center">
             <TrendingUp className="w-5 h-5 mr-3 text-indigo-600" />
             Content Velocity
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} dy={10} />
                <YAxis hide />
                <Tooltip 
                   contentStyle={{backgroundColor: '#fff', borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="views" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="lg:col-span-4 bg-slate-950 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-20">
             <Search className="w-24 h-24" />
          </div>
          <h3 className="text-xl font-black mb-6 relative z-10">Keyword Mastery</h3>
          <div className="space-y-6 relative z-10">
             {[
               {tag: 'AI Trends', val: 98},
               {tag: 'Future Tech', val: 84},
               {tag: 'SEO Intelligence', val: 92},
               {tag: 'Global Markets', val: 76}
             ].map((k, i) => (
                <div key={i}>
                   <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest mb-2">
                      <span className="text-slate-400">{k.tag}</span>
                      <span>{k.val}% Rank</span>
                   </div>
                   <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-400 rounded-full" style={{width: `${k.val}%`}}></div>
                   </div>
                </div>
             ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-10 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-black text-slate-950">Active Intelligence Reports</h3>
          <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700">Audit All Logs</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-10 py-5">Report Title</th>
                <th className="px-10 py-5">Sector</th>
                <th className="px-10 py-5">SEO Status</th>
                <th className="px-10 py-5 text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {articles.map((article) => (
                <tr key={article.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-10 py-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 mr-4 overflow-hidden shadow-sm">
                        <img src={article.imageUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                         <span className="font-bold text-slate-900 block leading-tight mb-1">{article.title}</span>
                         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Indexed {new Date(article.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-full uppercase tracking-widest border border-indigo-100">
                      {article.category}
                    </span>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex items-center">
                       <div className="text-xs font-bold text-slate-600 mr-4">{article.seo.score}% Health</div>
                       <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 rounded-full" style={{width: `${article.seo.score}%`}}></div>
                       </div>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <div className="flex items-center justify-end space-x-3">
                       <Link to={`/article/${article.seo.slug}`} className="p-2 hover:bg-white hover:shadow-md rounded-lg text-slate-400 hover:text-indigo-600 transition-all">
                          <ExternalLink className="w-4 h-4" />
                       </Link>
                       <button className="p-2 hover:bg-white hover:shadow-md rounded-lg text-slate-400 hover:text-slate-900 transition-all">
                          <MoreVertical className="w-4 h-4" />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
              {articles.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-10 py-32 text-center">
                    <div className="max-w-xs mx-auto">
                       <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                          <LayoutDashboard className="w-8 h-8" />
                       </div>
                       <p className="text-slate-500 font-medium mb-6">No publications found in current cycle.</p>
                       <Link to="/create" className="text-sm font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700">Generate Now</Link>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
