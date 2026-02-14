
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import CreateArticle from './pages/CreateArticle';
import ArticleView from './pages/ArticleView';
import Login from './pages/Login';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for mocked session
    const savedUser = localStorage.getItem('articly_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar user={user} onLogout={() => {
          localStorage.removeItem('articly_user');
          setUser(null);
        }} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/article/:slug" element={<ArticleView />} />
            <Route path="/login" element={<Login onLogin={(u) => setUser(u)} />} />
            <Route 
              path="/dashboard" 
              element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/create" 
              element={user ? <CreateArticle user={user} /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
        <footer className="bg-white border-t border-slate-200 py-8">
          <div className="container mx-auto px-4 text-center text-slate-500">
            <p>&copy; {new Date().getFullYear()} ArticlyAI. Smart SEO Publishing Powered by Gemini.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
