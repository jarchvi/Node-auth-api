const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const { check } = require('express-validator');
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');

// Register
router.post('/register', [
  check('username').isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  check('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], register);

// Login
router.post('/login', login);

// Protected routes
router.get('/user', auth, (req, res) => res.json({ msg: 'Hello authenticated user', user: req.user }));
router.get('/moderator', auth, role('moderator', 'admin'), (req, res) => res.json({ msg: 'Moderator or Admin' }));
router.get('/admin-only', auth, role('admin'), (req, res) => res.json({ msg: 'Admin only content' }));

module.exports = router;
