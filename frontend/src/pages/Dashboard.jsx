import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Sparkles, TrendingUp } from 'lucide-react';
import ForecastList from '../components/ForecastList';
import TravelRecommendations from '../components/TravelRecommendations';

import FavoriteButton from '../components/FavoriteButton';

// プレミアムダッシュボード（ホーム画面）
import { useLanguage } from '../context/LanguageContext';
import { useLocation } from 'react-router-dom';

const Dashboard = () => {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { t, language } = useLanguage();
    const location = useLocation();

    // 初期化時またはURLパラメータ変更時に検索を実行
    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const cityParam = searchParams.get('city');

        if (cityParam) {
            setCity(cityParam);
            fetchWeather(cityParam);
        }
    }, [location.search, language]);

    const fetchWeather = async (searchCity) => {
        if (!searchCity.trim()) return;

        setError('');
        setLoading(true);
        // setWeatherData(null); // Keep previous data while loading for smoother transition if needed, or clear it.

        try {
            const response = await axios.get(`http://localhost:5001/api/weather/${searchCity}?lang=${language}`);
            setWeatherData(response.data);
        } catch (err) {
            console.error('Search error:', err);
            // Handle error logic (similar to handleSearch)
            if (err.response) {
                if (err.response.status === 404) {
                    setError(t('error.not_found'));
                } else if (err.response.status === 500) {
                    setError(t('error.server'));
                } else {
                    setError(t('error.failed'));
                }
            } else if (err.request) {
                setError(t('error.network'));
            } else {
                setError(t('error.unexpected'));
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();

        if (!city.trim()) {
            setError(t('error.empty'));
            return;
        }

        // Use the common fetch function
        fetchWeather(city);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                {/* ヒーローセクション - 検索フォーム */}
                <div className="glass-effect rounded-3xl p-8 mb-8 shadow-2xl animate-fade-in">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-2xl shadow-lg">
                            <MapPin className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                {t('search.title')}
                            </h2>
                            <p className="text-gray-600 text-sm">{t('search.subtitle')}</p>
                        </div>
                    </div>

                    <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-4 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                placeholder={t('search.placeholder')}
                                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-400 focus:outline-none transition-all text-lg shadow-sm"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center gap-2 min-w-[140px]"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    <span>{t('search.loading')}</span>
                                </>
                            ) : (
                                <>
                                    <Search className="w-5 h-5" />
                                    <span>{t('search.button')}</span>
                                </>
                            )}
                        </button>
                    </form>

                    {/* エラーメッセージ */}
                    {error && (
                        <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg animate-slide-in flex items-start gap-3">
                            <span className="text-xl">⚠️</span>
                            <div>
                                <p className="font-semibold">{t('error.title')}</p>
                                {/* A bithacky on label, let's fix in translations if needed. But for now just error content */}
                                <p className="text-sm">{error}</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* 検索結果表示エリア */}
                {weatherData && (
                    <div className="space-y-6 animate-fade-in">
                        {/* 都市ヘッダー */}
                        <div className="glass-effect rounded-3xl p-6 shadow-xl">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
                                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                            {weatherData.city.name}
                                        </span>
                                        <span className="text-2xl text-gray-400">{t('weather.title')}</span>
                                    </h1>
                                    <p className="text-gray-500 mt-1 flex items-center gap-2">
                                        <MapPin className="w-4 h-4" />
                                        {weatherData.city.country}
                                    </p>
                                </div>
                                <FavoriteButton city={weatherData.city.name} />
                            </div>
                        </div>

                        {/* 現在の天気 - プレミアムカード */}
                        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500"></div>
                            <div className="absolute inset-0 bg-black/10"></div>
                            <div className="relative p-8 text-white">
                                <div className="flex flex-col md:flex-row justify-between items-center">
                                    <div className="text-center md:text-left mb-6 md:mb-0">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Sparkles className="w-5 h-5 text-yellow-300" />
                                            <p className="text-lg opacity-90 font-medium">{t('weather.current')}</p>
                                        </div>
                                        <p className="text-7xl font-bold my-4 drop-shadow-lg">
                                            {Math.round(weatherData.current.main.temp)}°C
                                        </p>
                                        <p className="text-2xl capitalize font-medium opacity-95">
                                            {weatherData.current.weather[0].description}
                                        </p>
                                        <div className="mt-4 flex gap-6 text-sm opacity-90">
                                            <div>
                                                <p className="text-white/70">{t('weather.feels_like')}</p>
                                                <p className="font-bold">{Math.round(weatherData.current.main.feels_like)}°C</p>
                                            </div>
                                            <div>
                                                <p className="text-white/70">{t('weather.humidity')}</p>
                                                <p className="font-bold">{weatherData.current.main.humidity}%</p>
                                            </div>
                                            <div>
                                                <p className="text-white/70">{t('weather.wind_speed')}</p>
                                                <p className="font-bold">{weatherData.current.wind.speed} m/s</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl"></div>
                                        <img
                                            src={`https://openweathermap.org/img/wn/${weatherData.current.weather[0].icon}@4x.png`}
                                            alt={weatherData.current.weather[0].description}
                                            className="w-40 h-40 drop-shadow-2xl relative z-10"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 推奨日 */}
                        <TravelRecommendations recommendations={weatherData.recommendations} />

                        {/* 週間予報 */}
                        <ForecastList forecastList={weatherData.forecast.list} />


                    </div>
                )}

                {/* 初期状態のプレースホルダー */}
                {!weatherData && !error && !loading && (
                    <div className="text-center py-20 animate-fade-in">
                        <div className="inline-block p-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mb-6">
                            <TrendingUp className="w-16 h-16 text-blue-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-700 mb-2">{t('dashboard.empty.title')}</h3>
                        <p className="text-gray-500">{t('dashboard.empty.desc')}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
