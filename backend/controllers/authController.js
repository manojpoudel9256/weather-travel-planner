const db = require('../config/db');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

// @desc    ユーザー登録
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'すべてのフィールドを入力してください' });
    }

    try {
        // ユーザーが既に存在するか確認
        const [existingUser] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({ message: 'ユーザーは既に存在します' });
        }

        // パスワードのハッシュ化
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 新しいユーザーを作成
        const [result] = await db.query('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashedPassword]);

        if (result.affectedRows > 0) {
            res.status(201).json({
                _id: result.insertId,
                email: email,
                token: generateToken(result.insertId),
            });
        } else {
            res.status(400).json({ message: '無効なユーザーデータです' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'サーバーエラーが発生しました' });
    }
};

// @desc    ユーザーログイン & トークン取得
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // メールアドレスでユーザーを検索
        const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        const user = users[0];

        // ユーザーが存在し、パスワードが一致するか確認
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user.id,
                email: user.email,
                token: generateToken(user.id),
            });
        } else {
            res.status(401).json({ message: 'メールアドレスまたはパスワードが無効です' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'サーバーエラーが発生しました' });
    }
};

module.exports = {
    registerUser,
    loginUser,
};
