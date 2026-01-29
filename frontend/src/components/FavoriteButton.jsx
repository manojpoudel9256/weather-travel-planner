import React, { useState } from 'react';
import axios from 'axios';
import { Heart } from 'lucide-react';

// お気に入り追加ボタンコンポーネント
// props: city (都市名), userId (ユーザーID - 仮実装)
const FavoriteButton = ({ city, userId = 1 }) => {
    const [loading, setLoading] = useState(false);

    const handleAddFavorite = async () => {
        if (!city) return;

        setLoading(true);
        try {
            // APIエンドポイントは http://localhost:5001/api/favorites (環境に合わせて調整)
            // userIdは仮で 1 などを送る (認証実装前のため)
            const response = await axios.post('http://localhost:5001/api/favorites', {
                cityName: city,
                userId: userId
            });

            alert(`「${city}」をお気に入りに追加しました！`);
            console.log('Success:', response.data);

        } catch (error) {
            console.error('Error adding favorite:', error);
            if (error.response && error.response.status === 400) {
                alert('この都市は既にお気に入りに登録されています。');
            } else {
                alert('お気に入りの追加に失敗しました。');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleAddFavorite}
            disabled={loading}
            className={`
        flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all
        ${loading ? 'bg-gray-300 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600 text-white shadow-md hover:shadow-lg active:scale-95'}
      `}
        >
            <Heart className={`w-5 h-5 ${loading ? '' : 'fill-current'}`} />
            <span>{loading ? '処理中...' : 'お気に入りに追加'}</span>
        </button>
    );
};

export default FavoriteButton;
