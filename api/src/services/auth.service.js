const bcrypt = require('bcrypt');
const { createUser, findUserByEmail, saveRefreshToken} = require('../models/user.model');
const {generateAccessToken, generateRefreshToken} = require('../utils/jwt');

const register = async (firstname, lastname, email, password) => {
    const hashed = await bcrypt.hash(password, 10);
    return await createUser(firstname, lastname, email, hashed);
}
const login = async (email, password) => {
    const user = await findUserByEmail(email);
    if (!user) {
        throw new Error('User not found');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error('Invalid credentials');
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    await saveRefreshToken(user.id, refreshToken);

    return { accessToken, refreshToken };
};

module.exports = {
    register,
    login
};