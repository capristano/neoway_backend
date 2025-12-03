const express = require('express');
const router = express.Router();
const personController = require('../controllers/personController');
const authenticateToken = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Person
 *   description: Person management endpoints
 */

/**
 * @swagger
 * /api/person:
 *   get:
 *     summary: Retrieve a paginated and sortable list of people
 *     tags: [Person]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *           minimum: 1
 *         description: Page number for pagination.
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *           minimum: 1
 *         description: Number of items per page.
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [name, cpfCnpjNumber, blocked]
 *           default: name
 *         description: Field used to sort the results.
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: asc
 *         description: Sort direction (ascending or descending).
 *     responses:
 *       200:
 *         description: A list of people with pagination metadata
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 people:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Person'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     currentPage:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *                     itemsPerPage:
 *                       type: integer
 *                     totalItems:
 *                       type: integer
 *       401:
 *         description: Unauthorized
 */
router.get('/', authenticateToken, personController.getPeople);

/**
 * @swagger
 * /api/person:
 *   post:
 *     summary: Create a new person
 *     tags: [Person]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               cpfCnpjNumber:
 *                 type: string
 *               blocked:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Person created successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 */
router.post('/', authenticateToken, personController.createPerson);

/**
 * @swagger
 * /api/person/{id}:
 *   put:
 *     summary: Update an existing person
 *     tags: [Person]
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
 *               name:
 *                 type: string
 *               blocked:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Person updated successfully
 *       404:
 *         description: Person not found
 *       401:
 *         description: Unauthorized
 */
router.put('/:id', authenticateToken, personController.updatePerson);

/**
 * @swagger
 * /api/person/{id}:
 *   delete:
 *     summary: Delete a person by ID
 *     tags: [Person]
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
 *         description: Person deleted successfully
 *       404:
 *         description: Person not found
 *       401:
 *         description: Unauthorized
 */
router.delete('/:id', authenticateToken, personController.deletePerson);

/**
 * @swagger
 * /api/person/validate:
 *   post:
 *     summary: Validate a CPF or CNPJ value
 *     tags: [Person]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               value:
 *                 type: string
 *                 example: "571.643.090-27"
 *                 description: CPF or CNPJ to validate (with or without formatting).
 *     responses:
 *       200:
 *         description: Validation result for the provided CPF/CNPJ
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 value:
 *                   type: string
 *                   example: "571.643.090-27"
 *                 isValid:
 *                   type: boolean
 *                   example: true
 *       400:
 *         description: Error during validation
 */
router.post('/validate', authenticateToken, personController.validateCpfOrCnpj);

module.exports = router;
