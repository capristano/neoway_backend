const express = require('express');
const router = express.Router();
const proofOfLifeController = require('../controllers/proofOfLifeController');
const authenticateToken = require('../middleware/authMiddleware');

// Private endpoints
router.get('/', authenticateToken, proofOfLifeController.getProofOfLife);
router.post('/', authenticateToken, proofOfLifeController.requestProofOfLife);

module.exports = router;
