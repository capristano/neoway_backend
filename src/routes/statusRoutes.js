const express = require('express');
const router = express.Router();
const { getStatus } = require('../controllers/statusController');
const authenticateToken = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Status
 *   description: Server status and health endpoints
 */

/**
 * @swagger
 * /api/status:
 *   get:
 *     summary: Get current server status
 *     description: Returns server uptime and the total number of requests since the last start.
 *     tags: [Status]
 *     responses:
 *       200:
 *         description: Current server status
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 uptimeSeconds:
 *                   type: integer
 *                   example: 12345
 *                   description: Uptime in seconds since the server started.
 *                 uptimeHuman:
 *                   type: string
 *                   example: "3h 25m 45s"
 *                   description: Human-readable uptime.
 *                 totalRequestsSinceStart:
 *                   type: integer
 *                   example: 157
 *                   description: Number of HTTP requests handled since the last server start.
 *                 startedAt:
 *                   type: string
 *                   format: date-time
 *                   example: "2025-12-02T14:44:12.811Z"
 *                   description: ISO timestamp when the server was started.
 */
router.get('/', authenticateToken, getStatus);

module.exports = router;
