const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// 登録エンドポイント
router.post('/register', registerUser);

// ログインエンドポイント
router.post('/login', loginUser);

module.exports = router;
