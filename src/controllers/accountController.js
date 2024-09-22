const Account = require('../models/account');
const PlanEnum = require('../constants/planEnum');

// Get account information for the logged-in user
exports.getAccount = async (req, res) => {
  try {
    const account = await Account.findOne({ where: { userId: req.user.id } });
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }
    res.status(200).json({
      subscriptionPlan: account.subscriptionPlan,
      cardNumber: '**** **** **** ****', // Masked for security
      expiryDate: account.expiryDate,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update subscription plan for the logged-in user
exports.updateSubscriptionPlan = async (req, res) => {
  const { plan } = req.body;
  try {
    const account = await Account.findOne({ where: { userId: req.user.id } });
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    account.subscriptionPlan = plan || PlanEnum.FREE;
    await account.save();
    res.status(200).json({ message: 'Subscription plan updated successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update payment information for the logged-in user
exports.updatePaymentInformation = async (req, res) => {
  const { cardNumber, expiryDate, cvv } = req.body;
  try {
    const account = await Account.findOne({ where: { userId: req.user.id } });
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    if (cardNumber) account.cardNumber = cardNumber;
    if (expiryDate) account.expiryDate = expiryDate;
    if (cvv) account.cvv = cvv;

    await account.save();
    res
      .status(200)
      .json({ message: 'Payment information updated successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
