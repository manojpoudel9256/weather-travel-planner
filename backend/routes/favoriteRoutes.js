const express = require('express');
const router = express.Router();
const { addFavoriteCity, getFavoriteCities, removeFavoriteCity } = require('../controllers/favoritesController');

// お気に入り追加
router.post('/', addFavoriteCity);

// お気に入り一覧取得
router.get('/', getFavoriteCities);

// お気に入り削除
router.delete('/:id', removeFavoriteCity);

module.exports = router;
