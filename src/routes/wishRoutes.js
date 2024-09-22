const express = require('express');
const router = express.Router();
const wishController = require('../controllers/wishController');
const authenticateToken = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Wish
 *   description: Wish management endpoints
 */

/**
 * @swagger
 * /api/wishes:
 *   get:
 *     summary: Retrieve a list of user’s wishes
 *     tags: [Wish]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: A list of wishes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Wish'
 *       401:
 *         description: Unauthorized
 */
router.get('/', authenticateToken, wishController.getAllWishes);

/**
 * @swagger
 * /api/wishes:
 *   post:
 *     summary: Create a new wish
 *     tags: [Wish]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               text:
 *                 type: string
 *               contacts:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     type:
 *                       type: string
 *                     contact:
 *                       type: string
 *     responses:
 *       201:
 *         description: Wish created successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 */
router.post('/', authenticateToken, wishController.createWish);

/**
 * @swagger
 * /api/wishes/{id}:
 *   put:
 *     summary: Update an existing wish
 *     tags: [Wish]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               text:
 *                 type: string
 *               contacts:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     type:
 *                       type: string
 *                     contact:
 *                       type: string
 *     responses:
 *       200:
 *         description: Wish updated successfully
 *       404:
 *         description: Wish not found
 *       401:
 *         description: Unauthorized
 */
router.put('/:id', authenticateToken, wishController.updateWish);

/**
 * @swagger
 * /api/wishes/{id}:
 *   delete:
 *     summary: Delete a wish by ID
 *     tags: [Wish]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Wish deleted successfully
 *       404:
 *         description: Wish not found
 *       401:
 *         description: Unauthorized
 */
router.delete('/:id', authenticateToken, wishController.deleteWish);

module.exports = router;
