import React from 'react';
import { Cloud, Droplets, Wind, Thermometer } from 'lucide-react';

// プレミアム天気予報コンポーネント
import { useLanguage } from '../context/LanguageContext';

const ForecastList = ({ forecastList }) => {
    const { t, language } = useLanguage();

    if (!forecastList || forecastList.length === 0) {
        return <div className="text-gray-500 text-center py-8">{t('forecast.no_data')}</div>;
    }

    // 日付ごとにグループ化し、正午のデータを代表として抽出
    const dailyForecasts = forecastList.filter(item => item.dt_txt.includes("12:00:00"));

    return (
        <div className="glass-effect rounded-3xl p-6 shadow-xl animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-2xl shadow-lg">
                    <Cloud className="w-7 h-7 text-white" />
                </div>
                <div>
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                        {t('forecast.title')}
                    </h3>
                    <p className="text-sm text-gray-600">{t('forecast.subtitle')}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {dailyForecasts.map((item, index) => (
                    <div
                        key={item.dt}
                        className="group relative overflow-hidden bg-gradient-to-br from-white to-blue-50 hover:from-blue-50 hover:to-cyan-50 p-5 rounded-2xl border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        {/* 背景装飾 */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-200/20 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>

                        <div className="relative z-10 flex flex-col items-center text-center">
                            {/* 日付 */}
                            <p className="font-bold text-gray-700 mb-2 text-sm">
                                {new Date(item.dt_txt).toLocaleDateString(language === 'en' ? 'en-US' : 'ja-JP', {
                                    month: 'numeric',
                                    day: 'numeric',
                                    weekday: 'short'
                                })}
                            </p>

                            {/* 天気アイコン */}
                            <div className="relative mb-2">
                                <div className="absolute inset-0 bg-blue-200/30 rounded-full blur-xl"></div>
                                <img
                                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                                    alt={item.weather[0].description}
                                    className="w-20 h-20 relative z-10 drop-shadow-lg group-hover:scale-110 transition-transform"
                                />
                            </div>

                            {/* 天気詳細 */}
                            <p className="text-xs text-gray-600 mb-3 font-medium capitalize">
                                {item.weather[0].description}
                            </p>

                            {/* 気温 */}
                            <div className="w-full space-y-2">
                                <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-2 rounded-xl shadow-md">
                                    <Thermometer className="w-4 h-4" />
                                    <span className="text-lg font-bold">{Math.round(item.main.temp)}°C</span>
                                </div>

                                {/* 追加情報 */}
                                <div className="grid grid-cols-2 gap-1 text-xs">
                                    <div className="flex items-center gap-1 text-gray-600 bg-blue-50 px-2 py-1 rounded-lg">
                                        <Droplets className="w-3 h-3" />
                                        <span>{item.main.humidity}%</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-gray-600 bg-blue-50 px-2 py-1 rounded-lg">
                                        <Wind className="w-3 h-3" />
                                        <span>{Math.round(item.wind.speed)}m/s</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ForecastList;
