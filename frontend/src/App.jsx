import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import FavoritesPage from './pages/FavoritesPage';


import { useLanguage } from './context/LanguageContext';

// プレミアムアプリケーションのメインコンポーネント
function App() {
  const { t } = useLanguage();

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/favorites" element={<FavoritesPage />} />

          </Routes>
        </main>

        {/* プレミアムフッター */}
        <footer className="mt-16 py-8 bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white">
          <div className="container mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <p className="text-sm font-medium">{t('nav.title')}</p>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
            </div>
            <p className="text-xs text-gray-400">
              &copy; 2024 {t('footer.rights')}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {t('footer.powered')}
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
