const express = require('express');
const router = express.Router();
const { getWeatherByCity } = require('../controllers/weatherController');

// 天気情報取得エンドポイント
router.get('/:city', getWeatherByCity);

module.exports = router;
