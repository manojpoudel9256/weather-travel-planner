import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CloudSun, Heart, Sparkles, Train } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageToggle from './LanguageToggle';

// プレミアムナビゲーションバー
const Navbar = () => {
    const location = useLocation();
    const { t } = useLanguage();

    const isActive = (path) => {
        return location.pathname === path
            ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm'
            : 'text-white/80 hover:bg-white/10 hover:text-white';
    };

    return (
        <nav className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 shadow-2xl sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    {/* ロゴ / タイトル */}
                    <Link
                        to="/"
                        className="flex items-center gap-3 text-white mb-4 md:mb-0 hover:scale-105 transition-transform duration-300 group"
                    >
                        <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm group-hover:bg-white/30 transition-all">
                            <CloudSun className="w-8 h-8" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="text-2xl font-bold">{t('nav.title')}</span>
                                <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
                            </div>
                            <p className="text-xs text-white/70">{t('nav.subtitle')}</p>
                        </div>
                    </Link>

                    {/* ナビゲーションリンク */}
                    <div className="flex items-center gap-3">
                        <LanguageToggle />
                        <Link
                            to="/"
                            className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-semibold ${isActive('/')}`}
                        >
                            <CloudSun className="w-5 h-5" />
                            <span>{t('nav.search')}</span>
                        </Link>
                        <Link
                            to="/favorites"
                            className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-semibold ${isActive('/favorites')}`}
                        >
                            <Heart className="w-5 h-5" />
                            <span>{t('nav.favorites')}</span>
                        </Link>

                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
