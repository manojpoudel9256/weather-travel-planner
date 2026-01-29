-- データベース作成 (存在しない場合)
CREATE DATABASE IF NOT EXISTS weather_travel_db;
USE weather_travel_db;

-- 1. ユーザーテーブル (users)
-- ユーザー情報を管理するテーブル
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY COMMENT 'ユーザーID (PK)',
    email VARCHAR(255) NOT NULL UNIQUE COMMENT 'メールアドレス',
    password VARCHAR(255) NOT NULL COMMENT 'パスワード (ハッシュ化推奨)',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '作成日時'
) COMMENT='ユーザー情報';

-- 2. お気に入りの都市テーブル (favorite_cities)
-- ユーザーが保存した都市を管理するテーブル
CREATE TABLE IF NOT EXISTS favorite_cities (
    id INT AUTO_INCREMENT PRIMARY KEY COMMENT 'ID (PK)',
    user_id INT NOT NULL COMMENT 'ユーザーID (FK)',
    city_name VARCHAR(100) NOT NULL COMMENT '都市名',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '登録日時',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) COMMENT='お気に入りの都市';
