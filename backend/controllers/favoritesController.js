const db = require('../config/db');

// @desc    お気に入りの都市を追加
// @route   POST /api/favorites
// @access  Private (TODO:認証ミドルウェア適用)
const addFavoriteCity = async (req, res) => {
    const { userId, cityName } = req.body; // 仮: フロントエンドからuserIdを送ってもらうか、認証ミドルウェアから取得

    if (!cityName) {
        return res.status(400).json({ message: '都市名を指定してください' });
    }

    try {
        // 同じ都市が既に登録されているか確認（オプション）
        const [existing] = await db.query('SELECT * FROM favorite_cities WHERE user_id = ? AND city_name = ?', [userId, cityName]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'この都市は既に登録されています' });
        }

        // データベースに登録
        const [result] = await db.query(
            'INSERT INTO favorite_cities (user_id, city_name) VALUES (?, ?)',
            [userId, cityName]
        );

        res.status(201).json({
            id: result.insertId,
            user_id: userId,
            city_name: cityName,
            message: 'お気に入りに登録しました'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'サーバーエラーが発生しました' });
    }
};

// @desc    お気に入りの都市一覧を取得
// @route   GET /api/favorites
// @access  Private
const getFavoriteCities = async (req, res) => {
    // クエリパラメータまたは認証情報からユーザーIDを取得
    const userId = req.query.userId || req.body.userId; // 仮実装

    if (!userId) {
        return res.status(400).json({ message: 'ユーザーIDが必要です' });
    }

    try {
        const [rows] = await db.query(
            'SELECT * FROM favorite_cities WHERE user_id = ? ORDER BY created_at DESC',
            [userId]
        );
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'サーバーエラーが発生しました' });
    }
};

// @desc    お気に入りの都市を削除
// @route   DELETE /api/favorites/:id
// @access  Private
const removeFavoriteCity = async (req, res) => {
    const id = req.params.id;

    try {
        const [result] = await db.query('DELETE FROM favorite_cities WHERE id = ?', [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: '削除対象が見つかりません' });
        }

        res.json({ message: 'お気に入りから削除しました', id: id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'サーバーエラーが発生しました' });
    }
};

module.exports = {
    addFavoriteCity,
    getFavoriteCities,
    removeFavoriteCity,
};
