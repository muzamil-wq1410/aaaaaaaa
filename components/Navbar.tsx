
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserProfile } from '../types';

interface NavbarProps {
  user: UserProfile | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">ArticlyAI</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Home</Link>
          <button onClick={() => navigate('/#categories')} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Categories</button>
          {user ? (
            <>
              <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Dashboard</Link>
              <Link to="/create" className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-full hover:bg-indigo-700 transition-all shadow-sm">
                Create Article
              </Link>
              <button 
                onClick={() => { onLogout(); navigate('/'); }}
                className="text-sm font-medium text-red-500 hover:text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="px-5 py-2 border border-slate-200 text-slate-700 text-sm font-medium rounded-full hover:bg-slate-50 transition-all">
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile menu could go here */}
      </div>
    </nav>
  );
};

export default Navbar;
