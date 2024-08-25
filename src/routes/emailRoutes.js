const express = require('express');
const router = express.Router();
const emailController = require('../controllers/emailController');
const authenticateToken = require('../middleware/authMiddleware');

// Private route for sending email
router.post('/send', authenticateToken, emailController.sendEmail);

module.exports = router;
