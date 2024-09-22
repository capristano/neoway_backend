const request = require('supertest');
const PlanEnum = require('../constants/planEnum'); // Import PlanEnum

describe('Account Endpoints', () => {
  const server = global.__SERVER__;
  const token = global.__TOKEN__;

  it('should get account information', async () => {
    const res = await request(server)
      .get('/api/account')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('subscriptionPlan', PlanEnum.FREE); // Default plan
  });

  it('should update subscription plan', async () => {
    const res = await request(server)
      .put('/api/account/subscription')
      .set('Authorization', `Bearer ${token}`)
      .send({ plan: PlanEnum.PRO });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty(
      'message',
      'Subscription plan updated successfully'
    );
  });

  it('should update payment information', async () => {
    const res = await request(server)
      .put('/api/account/payment')
      .set('Authorization', `Bearer ${token}`)
      .send({
        cardNumber: '4111111111111111',
        expiryDate: '12/25',
        cvv: '123',
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty(
      'message',
      'Payment information updated successfully'
    );
  });
});
