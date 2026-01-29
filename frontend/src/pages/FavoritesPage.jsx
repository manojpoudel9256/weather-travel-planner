import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Trash2, MapPin, Calendar, Sparkles } from 'lucide-react';

// プレミアムお気に入り都市一覧ページ
import { useLanguage } from '../context/LanguageContext';

const FavoritesPage = () => {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { t, language } = useLanguage();

    const userId = 1;

    useEffect(() => {
        fetchFavorites();
    }, []);

    const fetchFavorites = async () => {
        try {
            const response = await axios.get(`http://localhost:5001/api/favorites?userId=${userId}`);
            setFavorites(response.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching favorites:', err);
            setError(t('fav.error'));
            setLoading(false);
        }
    };

    const handleDelete = async (id, cityName) => {
        if (!window.confirm(t('fav.delete_confirm', cityName))) {
            return;
        }

        try {
            await axios.delete(`http://localhost:5001/api/favorites/${id}`);
            setFavorites(favorites.filter(city => city.id !== id));
            alert(t('fav.deleted'));
        } catch (err) {
            console.error('Delete error:', err);
            alert(t('fav.delete_fail'));
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">{t('fav.loading')}</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
                <div className="glass-effect p-8 rounded-3xl shadow-xl text-center">
                    <p className="text-red-500 text-lg">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                {/* ヘッダー */}
                <div className="glass-effect rounded-3xl p-8 mb-8 shadow-xl animate-fade-in">
                    <div className="flex items-center gap-4">
                        <div className="bg-gradient-to-br from-pink-500 to-rose-600 p-4 rounded-2xl shadow-lg">
                            <MapPin className="w-10 h-10 text-white" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                                    {t('fav.title')}
                                </h2>
                                <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse" />
                            </div>
                            <p className="text-gray-600 mt-1">
                                {t('fav.saved')}: <span className="font-bold text-pink-600">{favorites.length}{t('fav.items')}</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* コンテンツ */}
                {favorites.length === 0 ? (
                    <div className="glass-effect rounded-3xl p-12 text-center shadow-xl animate-fade-in">
                        <div className="inline-block p-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full mb-6">
                            <MapPin className="w-16 h-16 text-gray-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-700 mb-2">{t('fav.empty.title')}</h3>
                        <p className="text-gray-500">{t('fav.empty.desc')}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {favorites.map((fav, index) => (
                            <div
                                key={fav.id}
                                className="group relative overflow-hidden glass-effect rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-fade-in border-2 border-transparent hover:border-pink-300"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {/* 背景装飾 */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-200/30 to-rose-200/30 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>

                                <div className="relative z-10">
                                    {/* ヘッダー */}
                                    <div className="flex items-start justify-between mb-4">
                                        {/* Link area for the main content */}
                                        <Link
                                            to={`/?city=${fav.city_name}`}
                                            className="flex-1 flex items-center gap-3 cursor-pointer"
                                        >
                                            <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform">
                                                <MapPin className="text-white w-6 h-6" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-2xl text-gray-800 group-hover:text-blue-600 transition-colors">
                                                    {fav.city_name}
                                                </h3>
                                                <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                                    <Calendar className="w-3 h-3" />
                                                    <span>{new Date(fav.created_at).toLocaleDateString(language === 'en' ? 'en-US' : 'ja-JP')}</span>
                                                </div>
                                            </div>
                                        </Link>

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleDelete(fav.id, fav.city_name);
                                            }}
                                            className="text-gray-400 hover:text-red-500 p-2 rounded-xl hover:bg-red-50 transition-all group/btn z-20 relative"
                                            title={t('fav.delete')}
                                        >
                                            <Trash2 className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                                        </button>
                                    </div>

                                    {/* フッター */}
                                    <div className="mt-4 pt-4 border-t border-gray-200">
                                        <p className="text-sm text-gray-600 flex items-center gap-2">
                                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                            {t('fav.added')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FavoritesPage;
