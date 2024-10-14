const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const authenticateToken = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard management endpoints
 */

/**
 * @swagger
 * /api/users/dashboard:
 *   get:
 *     summary: Get user dashboard with wishes count, last proof of life, and account plan
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: User dashboard data retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accountPlan:
 *                   type: string
 *                   enum: [free, pro]
 *                 wishesAmount:
 *                   type: integer
 *                 lastProofOfLife:
 *                   type: string
 *                   format: date-time
 *       401:
 *         description: Unauthorized
 *       400:
 *         description: Bad request
 */
router.get('/', authenticateToken, dashboardController.getUserDashboard);

module.exports = router;
