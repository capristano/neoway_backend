const Wish = require('../models/wish');
const ProofOfLife = require('../models/proofOfLife');
const Account = require('../models/account');
const PlanEnum = require('../constants/planEnum');

exports.getUserDashboard = async (req, res) => {
  try {
    const userId = req.user.id;
    const account = await Account.findOne({ where: { userId } });
    const wishCount = await Wish.count({ where: { userId } });
    const proofOfLife = await ProofOfLife.findOne({
      where: { userId },
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({
      wishesAmount: wishCount,
      lastProofOfLife: proofOfLife ? proofOfLife.lastProof : null,
      accountPlan: account ? account.subscriptionPlan : PlanEnum.FREE,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
