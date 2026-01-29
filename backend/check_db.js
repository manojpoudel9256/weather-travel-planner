const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'weather_travel_db',
};

async function checkAndFixUser() {
    let connection;
    try {
        console.log('Connecting to database...');
        console.log('Config:', dbConfig);
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected.');

        const [users] = await connection.execute('SELECT * FROM users WHERE id = 1');
        console.log('Users with ID 1:', users);

        if (users.length === 0) {
            console.log('User ID 1 not found. Creating test user...');
            await connection.execute('INSERT INTO users (id, email, password) VALUES (1, "test@example.com", "password")');
            console.log('Test user created successfully.');
        } else {
            console.log('User ID 1 already exists.');
        }

    } catch (error) {
        console.error('Database Error:', error);
    } finally {
        if (connection) await connection.end();
    }
}

checkAndFixUser();
