import React from 'react';
import { CalendarCheck, Sparkles } from 'lucide-react';

// プレミアム旅行推奨日コンポーネント
import { useLanguage } from '../context/LanguageContext';

const TravelRecommendations = ({ recommendations }) => {
    const { t, language } = useLanguage();

    if (!recommendations || recommendations.length === 0) {
        return null;
    }

    return (
        <div className="glass-effect rounded-3xl p-6 shadow-xl border-2 border-green-200 animate-slide-in">
            <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-2xl shadow-lg">
                    <CalendarCheck className="w-7 h-7 text-white" />
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                            {t('rec.title')}
                        </h3>
                        <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" />
                    </div>
                    <p className="text-sm text-gray-600">
                        {t('rec.subtitle')}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {recommendations.map((item, index) => (
                    <div
                        key={index}
                        className="group relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 px-5 py-4 rounded-2xl border-2 border-green-200 hover:border-green-400 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 cursor-pointer"
                    >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-green-200/30 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-1">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-xs font-semibold text-green-700 uppercase">{t('rec.label')}</span>
                            </div>
                            <p className="font-bold text-lg text-gray-800">
                                {new Date(item.date).toLocaleDateString(language === 'en' ? 'en-US' : 'ja-JP', {
                                    month: 'long',
                                    day: 'numeric',
                                    weekday: 'short'
                                })}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 p-4 bg-green-50 rounded-xl border border-green-200">
                <p className="text-sm text-green-800 flex items-center gap-2">
                    <span className="text-lg">✨</span>
                    <span><strong>{recommendations.length}</strong>{t('rec.found')}</span>
                </p>
            </div>
        </div>
    );
};

export default TravelRecommendations;
