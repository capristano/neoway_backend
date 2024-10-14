const request = require('supertest');
const StatusEnum = require('../constants/statusEnum');
const jwt = require('jsonwebtoken');

describe('Wish Endpoints', () => {
  const server = global.__SERVER__;
  const token = global.__TOKEN__;

  let wishId;
  let userId;

  // Before running the tests
  beforeAll(() => {
    // Decode the JWT to get the user ID
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    userId = decodedToken.id;
  });

  it('should create a new wish with default status', async () => {
    const res = await request(server)
      .post('/api/wishes')
      .set('Authorization', `Bearer ${token}`)
      .send({
        text: 'This is my last wish',
        contacts: [{ type: 'email', contact: 'contact@example.com' }],
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('wish');
    expect(res.body.wish.status).toBe(StatusEnum.ACTIVE);
    expect(res.body.wish.userId).toBe(userId);
    wishId = res.body.wish.id;
  });

  it('should create a new wish with a specific status', async () => {
    const res = await request(server)
      .post('/api/wishes')
      .set('Authorization', `Bearer ${token}`)
      .send({
        text: 'Another wish',
        contacts: [{ type: 'email', contact: 'contact@example.com' }],
        status: StatusEnum.COMPLETED,
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('wish');
    expect(res.body.wish.status).toBe(StatusEnum.COMPLETED);
    expect(res.body.wish.userId).toBe(userId);
  });

  it('should get all wishes', async () => {
    const res = await request(server)
      .get('/api/wishes')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.wishes.length).toBeGreaterThan(0);
    res.body.wishes.forEach((wish) => {
      expect(wish.userId).toBe(userId);
    });
  });

  it('should update a wish status', async () => {
    const res = await request(server)
      .put(`/api/wishes/${wishId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        text: 'Updated wish text',
        contacts: [{ type: 'email', contact: 'updated@example.com' }],
        status: StatusEnum.CANCELLED,
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('wish');
    expect(res.body.wish.status).toBe(StatusEnum.CANCELLED);
    expect(res.body.wish.userId).toBe(userId);
  });

  it('should delete a wish', async () => {
    const res = await request(server)
      .delete(`/api/wishes/${wishId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('message', 'Wish deleted successfully');
  });
});
