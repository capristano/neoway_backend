const express = require('express');
const router = express.Router();
const wishController = require('../controllers/wishController');
const authenticateToken = require('../middleware/authMiddleware');

// Private endpoints
router.get('/', authenticateToken, wishController.getAllWishes);
router.post('/', authenticateToken, wishController.createWish);
router.put('/:id', authenticateToken, wishController.updateWish);
router.delete('/:id', authenticateToken, wishController.deleteWish);

module.exports = router;
