const pool = require('../config/db');

const createUser = async (firstname, lastname, email, password) => {
    const result = await pool.query(
        'INSERT INTO users (firstName, lastName, email, password) VALUES ($1, $2, $3, $4) RETURNING [id, uuid, email]',
        [firstname, lastname, email, password]
    );
    return result.rows[0];
};

const findUserByEmail = async (email) => {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
};

const saveRefreshToken = async (userId, refreshToken) => {
    await pool.query('UPDATE users SET refresh_token = $1 WHERE id = $2', [refreshToken, userId]);
};

module.exports = {
    createUser,
    findUserByEmail,
    saveRefreshToken,
};