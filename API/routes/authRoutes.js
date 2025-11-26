const express = require('express');
const { register, login, logout, requireAuth } = require('../controllers/authController');
const router = express.Router();

router.post('/register' , register);
router.post('/login' , login);
// router.post('/logout' , logout);

// router.get('/profile', requireAuth, (req, res) => {
//     res.json({ message: "This is a protected route", user: req.session.userId });
// });

module.exports = router ;