const ProofOfLife = require('../models/proofOfLife');

exports.getProofOfLife = async (req, res) => {
  try {
    const userId = req.user.id;
    const proofOfLife = await ProofOfLife.findOne({ where: { userId } });
    if (!proofOfLife) {
      return res.status(404).json({ message: 'No proof of life record found' });
    }
    res.status(200).json({
      lastProof: proofOfLife.lastProof,
      nextProof: proofOfLife.nextProof,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.requestProofOfLife = async (req, res) => {
  const { proofInterval = 30 } = req.body;
  const userId = req.user.id;

  try {
    const now = new Date();
    const nextProof = new Date();
    nextProof.setDate(now.getDate() + proofInterval); // Adjust proof date based on the interval

    const proofOfLife = await ProofOfLife.create({
      userId,
      lastProof: now,
      nextProof,
    });

    res.status(201).json({
      message: 'Proof of life requested successfully',
      proofOfLife,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
