const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const weatherRoutes = require('./routes/weatherRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');

// 環境変数の読み込み
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ミドルウェア設定
app.use(cors()); // CORS許可
app.use(express.json()); // JSONボディの解析

// ルート設定
app.use('/api/auth', authRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/favorites', favoriteRoutes);


// ルートエンドポイント（API稼働確認用）
app.get('/', (req, res) => {
    res.send('APIは正常に稼働しています。');
});

// データベース接続テスト用エンドポイント（必要に応じて削除可能）
app.get('/api/test-db', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT 1 + 1 AS solution');
        res.json({ message: 'データベース接続成功', result: rows[0].solution });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'データベースエラー', error: error.message });
    }
});

// サーバー起動
app.listen(PORT, () => {
    console.log(`サーバーがポート ${PORT} で起動しました。`);
});
