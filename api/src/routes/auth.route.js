const experess = require('express');
const router = experess.Router();
const {
    registerUser,
    loginUser,
    refreshToken,
    logOutUser
} = require('../controllers/auth.controller');

const {verifyToken} = require('../middlewares/auth.middleware');
const authController = require('../controllers/auth.controller');

router.get('/home', verifyToken, (req, res) => {
    res.json({ message: 'This is a protected route', user: req.user });
});

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/refresh', refreshToken);
router.post('/logout', logOutUser);
router.get('/user/:uuid', authController.getUserById);

module.exports = router;