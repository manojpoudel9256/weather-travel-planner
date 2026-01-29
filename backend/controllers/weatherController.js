const axios = require('axios');

// 旅行に適した天気かどうかを判定するロジック
// 条件:
// 1. 気温が 18度以上 30度以下
// 2. 雨(Rain), 雪(Snow), 雷雨(Thunderstorm) が含まれない
// OpenWeatherMap Weather Condition Codes: https://openweathermap.org/weather-conditions
const analyzeWeatherForTravel = (forecastList) => {
    const recommendedDates = [];

    // 日付ごとにデータをグループ化するためのマップ
    const dailyForecasts = {};

    forecastList.forEach(item => {
        // 日付部分のみ取得 (YYYY-MM-DD)
        const date = item.dt_txt.split(' ')[0];

        if (!dailyForecasts[date]) {
            dailyForecasts[date] = [];
        }
        dailyForecasts[date].push(item);
    });

    // 各日について条件をチェック
    for (const [date, items] of Object.entries(dailyForecasts)) {
        let isSuitable = true;
        let rejectReason = null;

        for (const item of items) {
            const temp = item.main.temp;
            const weatherId = item.weather[0].id;
            const weatherMain = item.weather[0].main;

            // 気温チェック (18度〜30度)
            if (temp < 18 || temp > 30) {
                isSuitable = false;
                rejectReason = `気温範囲外 (${temp}°C)`;
                break;
            }

            // 天候チェック (雨、雪、雷雨を除外)
            // 2xx: Thunderstorm, 3xx: Drizzle, 5xx: Rain, 6xx: Snow
            if (weatherId >= 200 && weatherId < 700) {
                isSuitable = false;
                rejectReason = `悪天候 (${weatherMain})`;
                break;
            }
        }

        if (isSuitable) {
            recommendedDates.push({
                date: date,
                status: 'Recommended',
                description: '旅行に最適な気候です'
            });
        }
    }

    return recommendedDates;
};

// @desc    都市名から天気情報を取得し、旅行の推奨日を提案
// @route   GET /api/weather/:city
// @access  Public
const getWeatherByCity = async (req, res) => {
    const city = req.params.city;
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!city) {
        return res.status(400).json({ message: '都市名を指定してください' });
    }

    if (!apiKey) {
        return res.status(500).json({ message: 'APIキーが設定されていません' });
    }

    try {
        // プロミスを並列実行して現在の天気と予報を同時に取得
        // 単位は metric (摂氏) を使用
        const lang = req.query.lang || 'ja';
        const [currentWeatherRes, forecastRes] = await Promise.all([
            axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=${lang}`),
            axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=${lang}`)
        ]);

        // 旅行の推奨日を分析
        const recommendations = analyzeWeatherForTravel(forecastRes.data.list);

        const weatherData = {
            city: forecastRes.data.city,
            current: currentWeatherRes.data,
            recommendations: recommendations, // 推奨日のリストを追加
            forecast: forecastRes.data
        };

        res.json(weatherData);

    } catch (error) {
        console.error('OpenWeather API Error:', error.message);
        if (error.response) {
            // APIからのエラーレスポンスがある場合
            return res.status(error.response.status).json({ message: '天気情報の取得に失敗しました', details: error.response.data });
        }
        res.status(500).json({ message: 'サーバーエラーが発生しました' });
    }
};

module.exports = {
    getWeatherByCity,
};
