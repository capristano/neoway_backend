const request = require('supertest');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const Wish = require('../models/wish');
const ProofOfLife = require('../models/proofOfLife');
const Account = require('../models/account');
const PlanEnum = require('../constants/planEnum');

describe('User Dashboard Endpoints', () => {
  const server = global.__SERVER__;

  let userId;
  let token;

  // Create test data (wishes, proof of life, and account) before running tests
  beforeAll(async () => {
    const hashedPassword = await bcrypt.hash('password', 10);
    const user = await User.create({
      firstName: 'Sarah',
      lastName: 'Roberts',
      email: 'sarah@example.com',
      password: hashedPassword,
    });
    userId = user.id;

    token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    // Create some test wishes for the user
    await Wish.bulkCreate([
      {
        text: 'Wish 1',
        contacts: [{ type: 'email', contact: 'contact1@example.com' }],
        userId,
      },
      {
        text: 'Wish 2',
        contacts: [{ type: 'email', contact: 'contact2@example.com' }],
        userId,
      },
    ]);

    // Create a proof of life entry for the user
    const now = new Date();
    const nextProof = new Date();
    nextProof.setDate(now.getDate() + 30); // Set next proof to 30 days in the future
    await ProofOfLife.create({
      userId,
      lastProof: now,
      nextProof,
    });

    await Account.create({
      userId,
      subscriptionPlan: PlanEnum.PRO,
    });
  });

  // Test to check if dashboard returns wishes amount, last proof of life, and account plan
  it('should get wishes amount, last proof of life, and account plan', async () => {
    const res = await request(server)
      .get('/api/dashboard')
      .set('Authorization', `Bearer ${token}`); // Send token in the request header
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('wishesAmount', 2); // Check if the wishes count is correct
    expect(res.body).toHaveProperty('lastProofOfLife'); // Check if last proof of life exists
    expect(res.body).toHaveProperty('accountPlan', PlanEnum.PRO); // Check if account plan is 'pro'
  });

  // Test for unauthorized access without token
  it('should return 401 for unauthorized access', async () => {
    const res = await request(server).get('/api/dashboard'); // No token provided
    expect(res.statusCode).toEqual(401); // Check if the response is unauthorized
  });
});
