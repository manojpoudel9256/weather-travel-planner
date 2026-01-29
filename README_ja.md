# Weather & Travel Planner (天気・旅行プランナー)

天候条件に基づいて旅行を計画するためのフルスタックWebアプリケーションです。リアルタイムの天気予報、旅行に最適な日程の提案、お気に入りの都市の保存機能などを提供します。

## 機能 (Features)

- **天気検索**: 世界中のあらゆる都市の現在天気、5日間予報、詳細データ（気温、湿度、風速）を取得します。
- **旅行のおすすめ**: 気象条件を自動的に分析し、旅行に最適な日程を提案します。
- **お気に入り都市**: お気に入りの旅行先を保存して、すぐにアクセスできます。
    - **ディープリンク**: お気に入りの都市をクリックすると、ダッシュボードでその都市の天気を即座に表示します。
- **多言語対応**: **日本語**と**英語**に完全対応しており、即座に言語を切り替えることができます。
- **レスポンシブデザイン**: Tailwind CSSを使用したモダンなグラスモーフィズムデザイン。

## 技術スタック (Tech Stack)

- **フロントエンド**: React (Vite), Tailwind CSS, Lucide React (Icons), Axios
- **バックエンド**: Node.js, Express.js
- **データベース**: MySQL (XAMPPを使用)
- **API**: OpenWeatherMap API

## 前提条件 (Prerequisites)

- Node.js (v14以上)
- XAMPP (MySQLデータベース用)
- OpenWeatherMap APIキー

## セットアップ手順 (Setup Instructions)

### 1. データベースのセットアップ
1.  XAMPPコントロールパネルから **MySQL** を起動します。
2.  `backend/database.sql` ファイルをMySQLにインポートして、`weather_travel_db` データベースと必要なテーブルを作成します。
    - phpMyAdmin または コマンドラインを使用してください。
3.  お気に入り機能のために、テストユーザー（ID: 1）が存在することを確認してください。

### 2. バックエンドのセットアップ
1.  backendディレクトリに移動します:
    ```bash
    cd backend
    ```
2.  依存関係をインストールします:
    ```bash
    npm install
    ```
3.  `.env` ファイルで環境変数を設定します:
    ```env
    PORT=5001
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=
    DB_NAME=weather_travel_db
    OPENWEATHER_API_KEY=あなたのAPIキー
    ```
4.  サーバーを起動します:
    ```bash
    npm run dev
    ```
    バックエンドは `http://localhost:5001` で起動します。

### 3. フロントエンドのセットアップ
1.  frontendディレクトリに移動します:
    ```bash
    cd frontend
    ```
2.  依存関係をインストールします:
    ```bash
    npm install
    ```
3.  開発サーバーを起動します:
    ```bash
    npm run dev
    ```
4.  ブラウザで `http://localhost:5173` を開きます。

## ライセンス

このプロジェクトは MIT ライセンスの下で公開されています。
