const request = require('supertest');
const { app, getToken } = require('./setupTests');

describe('User Endpoints', () => {
  let token;
  let userId;

  beforeAll(() => {
    token = getToken();
  });

  it('should create a new user', async () => {
    const res = await request(app).post('/api/users/register').send({
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane@example.com',
      password: 'password',
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('userId');
    userId = res.body.userId;
  });

  it('should login a user', async () => {
    const res = await request(app).post('/api/users/login').send({
      email: 'jane@example.com',
      password: 'password',
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should get all users', async () => {
    const res = await request(app)
      .get('/api/users/')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('should get a user by ID', async () => {
    const res = await request(app)
      .get(`/api/users/${userId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('email', 'jane@example.com');
  });

  it('should update a user', async () => {
    const res = await request(app)
      .put(`/api/users/${userId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        firstName: 'Jane',
        lastName: 'Doe',
        email: 'jane_updated@example.com',
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('user');
    expect(res.body.user).toHaveProperty('firstName', 'Jane');
    expect(res.body.user).toHaveProperty('email', 'jane_updated@example.com');
  });

  it('should delete a user', async () => {
    const res = await request(app)
      .delete(`/api/users/${userId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('message', 'User deleted successfully');
  });
});
