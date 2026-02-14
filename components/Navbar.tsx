
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { UserProfile } from '../types';
import { Sparkles, LayoutDashboard, PlusCircle, LogOut, User } from 'lucide-react';

interface NavbarProps {
  user: UserProfile | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === '/create') return null; // Minimalist studio view

  return (
    <nav className="sticky top-0 z-[100] h-20 glass border-b border-slate-200">
      <div className="container mx-auto h-full px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-slate-950 rounded-2xl flex items-center justify-center transition-all group-hover:rotate-6 group-hover:scale-110">
            <Sparkles className="w-5 h-5 text-indigo-400 fill-indigo-400" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-950">Articly<span className="text-indigo-600">AI</span></span>
        </Link>

        <div className="hidden md:flex items-center space-x-10">
          <Link to="/" className={`text-sm font-bold uppercase tracking-widest transition-all hover:text-indigo-600 ${location.pathname === '/' ? 'text-indigo-600' : 'text-slate-500'}`}>Intelligence</Link>
          <Link to="/#categories" className="text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition-all">Search Trends</Link>
          
          {user ? (
            <div className="flex items-center space-x-6 pl-10 border-l border-slate-200">
              <Link to="/dashboard" className="flex items-center text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition-all">
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Console
              </Link>
              <Link to="/create" className="px-6 py-3 bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-950/10 flex items-center">
                <PlusCircle className="w-4 h-4 mr-2" />
                Create Studio
              </Link>
              <button 
                onClick={() => { onLogout(); navigate('/'); }}
                className="text-slate-400 hover:text-red-500 transition-all"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="px-8 py-3 bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-950/10">
              Access Terminal
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
