const request = require('supertest');

describe('User Endpoints', () => {
  const server = global.__SERVER__;

  it('should create a new user', async () => {
    const res = await request(server).post('/api/users/register').send({
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane@example.com',
      password: 'password',
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('userId');
  });

  it('should login a user', async () => {
    const res = await request(server).post('/api/users/login').send({
      email: 'jane@example.com',
      password: 'password',
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });
});
