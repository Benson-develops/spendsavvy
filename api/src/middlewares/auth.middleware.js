const jwt = require('jsonwebtoken');
const verifyToken = (req, res, next) => {
    const requestToken = req.headers.authorization?.split(' ')[1];
    if (!requestToken) {
        return res.status(403).json({ error: 'Invalid Access token' });
    }
    try {
        const user = jwt.verify(requestToken, process.env.JWT_SECRET);
        req.user = user;
        next();
    }
    catch (err) {
        res.status(401).json({ error: 'Unauthorized' });
    }
}

module.exports = {
    verifyToken
};