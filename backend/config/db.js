const mysql = require('mysql2');
require('dotenv').config();

// MySQLデータベース接続設定
// XAMPPのデフォルト設定（localhost, root, パスワードなし）に合わせています
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'weather_travel_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// プロミスベースのプールをエクスポート
const promisePool = pool.promise();

module.exports = promisePool;
