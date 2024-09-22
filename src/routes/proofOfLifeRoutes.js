const express = require('express');
const router = express.Router();
const proofOfLifeController = require('../controllers/proofOfLifeController');
const authenticateToken = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Proof of Life
 *   description: Proof of life management endpoints
 */

/**
 * @swagger
 * /api/proof-of-life:
 *   get:
 *     summary: Get proof of life information
 *     tags: [Proof of Life]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Proof of life information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 lastProof:
 *                   type: string
 *                   format: date-time
 *                 nextProof:
 *                   type: string
 *                   format: date-time
 *       404:
 *         description: No proof of life record found
 *       401:
 *         description: Unauthorized
 */
router.get('/', authenticateToken, proofOfLifeController.getProofOfLife);

/**
 * @swagger
 * /api/proof-of-life:
 *   post:
 *     summary: Request a new proof of life
 *     tags: [Proof of Life]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               proofInterval:
 *                 type: integer
 *                 example: 30
 *     responses:
 *       201:
 *         description: Proof of life requested successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 */
router.post('/', authenticateToken, proofOfLifeController.requestProofOfLife);

module.exports = router;
