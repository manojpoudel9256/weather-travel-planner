const jwt = require('jsonwebtoken');

// JWTトークンを生成する関数
// ユーザーIDをペイロードに含め、環境変数のシークレットキーで署名する
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d', // トークンの有効期限は30日
    });
};

module.exports = generateToken;
