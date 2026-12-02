const express = require('express');
const {
  signup,
  login,
  logout,
  getProfile,
  getAllUsers,
} = require('../controllers/authController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);
router.get('/profile', verifyToken, getProfile);
router.get('/users', verifyToken, authorizeRoles('admin'), getAllUsers);

module.exports = router;
