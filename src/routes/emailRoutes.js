const express = require('express');
const router = express.Router();
const emailController = require('../controllers/emailController');
const authenticateToken = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Email
 *   description: Email management endpoints
 */

/**
 * @swagger
 * /api/email/send:
 *   post:
 *     summary: Send an email
 *     tags: [Email]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               to:
 *                 type: string
 *                 example: "recipient@example.com"
 *               subject:
 *                 type: string
 *                 example: "Subject of the email"
 *               text:
 *                 type: string
 *                 example: "Email body in plain text"
 *               html:
 *                 type: string
 *                 example: "<h1>Email body in HTML</h1>"
 *     responses:
 *       200:
 *         description: Email sent successfully
 *       500:
 *         description: Error sending email
 */
router.post('/send', authenticateToken, emailController.sendEmail);

module.exports = router;
