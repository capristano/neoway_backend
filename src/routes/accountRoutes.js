const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');
const authenticateToken = require('../middleware/authMiddleware');

// Private endpoints for account management
router.get('/', authenticateToken, accountController.getAccount);
router.put(
  '/subscription',
  authenticateToken,
  accountController.updateSubscriptionPlan
);
router.put(
  '/payment',
  authenticateToken,
  accountController.updatePaymentInformation
);

module.exports = router;
