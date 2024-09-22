const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');
const authenticateToken = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Account
 *   description: Account management endpoints
 */

/**
 * @swagger
 * /api/account:
 *   get:
 *     summary: Get account information
 *     tags: [Account]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Account information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 subscriptionPlan:
 *                   type: string
 *                   enum: [free, pro]
 *                 cardNumber:
 *                   type: string
 *                   example: "**** **** **** ****"
 *                 expiryDate:
 *                   type: string
 *                   example: "12/25"
 *       404:
 *         description: Account not found
 *       401:
 *         description: Unauthorized
 */
router.get('/', authenticateToken, accountController.getAccount);

/**
 * @swagger
 * /api/account/subscription:
 *   put:
 *     summary: Update subscription plan
 *     tags: [Account]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               plan:
 *                 type: string
 *                 enum: [free, pro]
 *     responses:
 *       200:
 *         description: Subscription plan updated successfully
 *       404:
 *         description: Account not found
 *       401:
 *         description: Unauthorized
 */
router.put(
  '/subscription',
  authenticateToken,
  accountController.updateSubscriptionPlan
);

/**
 * @swagger
 * /api/account/payment:
 *   put:
 *     summary: Update payment information
 *     tags: [Account]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cardNumber:
 *                 type: string
 *                 example: "4111111111111111"
 *               expiryDate:
 *                 type: string
 *                 example: "12/25"
 *               cvv:
 *                 type: string
 *                 example: "123"
 *     responses:
 *       200:
 *         description: Payment information updated successfully
 *       404:
 *         description: Account not found
 *       401:
 *         description: Unauthorized
 */
router.put(
  '/payment',
  authenticateToken,
  accountController.updatePaymentInformation
);

module.exports = router;
