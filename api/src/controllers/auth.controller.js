const { register, login } = require('../services/auth.service');
const { generateAccessToken } = require('../utils/jwt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const registerUser = async (req, res) => {
    try {
        const user = await register(req.body.firstname, req.body.lastname, req.body.email, req.body.password);
        res.json({ id: user.id, email: user.email });
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const tokens = await login(req.body.email, req.body.password);
        res.json(tokens);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
}

const refreshToken = async (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken) {
        return res.status(401).json({ error: 'Refresh token required' });
    }
    try {
        const user = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
        const dbUser = await pool.query('SELECT * FROM users WHERE id = $1', [user.id]);
        if (dbUser.rows.length === 0 || dbUser.rows[0].refresh_token !== refreshToken) {
            return res.status(403).json({ error: 'Invalid refresh token' });
        }
        const accessToken = generateAccessToken(dbUser.rows[0]);
        res.json({ accessToken });
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const logOutUser = async (req, res) => {
    const { userId } = req.body;
    await pool.query('UPDATE users SET refresh_token = NULL WHERE id = $1', [userId]);
    res.json({ message: 'Logged out successfully' });
}

module.exports = {
    registerUser,
    loginUser,
    refreshToken,
    logOutUser
};