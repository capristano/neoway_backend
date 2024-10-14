const request = require('supertest');
const jwt = require('jsonwebtoken');

describe('ProofOfLife Endpoints', () => {
  const server = global.__SERVER__;
  const token = global.__TOKEN__;

  let userId;

  // Before running the tests
  beforeAll(async () => {
    // Decode the JWT to get the user ID
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    userId = decodedToken.id;
  });

  it('should request a new proof of life with the default interval (30 days)', async () => {
    const res = await request(server)
      .post('/api/proof-of-life')
      .set('Authorization', `Bearer ${token}`)
      .send();
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty(
      'message',
      'Proof of life requested successfully'
    );
    expect(res.body).toHaveProperty('proofOfLife');
    expect(res.body.proofOfLife.userId).toBe(userId);

    const lastProof = new Date(res.body.proofOfLife.lastProof);
    const nextProof = new Date(res.body.proofOfLife.nextProof);
    const expectedNextProof = new Date(lastProof);
    expectedNextProof.setDate(lastProof.getDate() + 30);

    expect(nextProof.toISOString()).toBe(expectedNextProof.toISOString());
  });

  it('should request a new proof of life with a custom interval (e.g., 60 days)', async () => {
    const res = await request(server)
      .post('/api/proof-of-life')
      .set('Authorization', `Bearer ${token}`)
      .send({
        proofInterval: 60,
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty(
      'message',
      'Proof of life requested successfully'
    );
    expect(res.body).toHaveProperty('proofOfLife');
    expect(res.body.proofOfLife.userId).toBe(userId);

    const lastProof = new Date(res.body.proofOfLife.lastProof);
    const nextProof = new Date(res.body.proofOfLife.nextProof);
    const expectedNextProof = new Date(lastProof);
    expectedNextProof.setDate(lastProof.getDate() + 60);

    expect(nextProof.toISOString()).toBe(expectedNextProof.toISOString());
  });

  it('should get proof of life information', async () => {
    const res = await request(server)
      .get('/api/proof-of-life')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('lastProof');
    expect(res.body).toHaveProperty('nextProof');
  });
});
