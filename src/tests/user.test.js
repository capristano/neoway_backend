const request = require('supertest');
const app = require('../server');
const sequelize = require('../config/database');
const User = require('../models/user');

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('User Endpoints', () => {
  it('should create a new user', async () => {
    const res = await request(app).post('/api/users/register').send({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'password',
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('user');
  });

  it('should login a user', async () => {
    const res = await request(app).post('/api/users/login').send({
      email: 'john@example.com',
      password: 'password',
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should get all users', async () => {
    const res = await request(app).get('/api/users/');
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('should get a user by ID', async () => {
    const users = await User.findAll();
    const user = users[0];
    const res = await request(app).get(`/api/users/${user.id}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('email', user.email);
  });

  it('should update a user', async () => {
    const users = await User.findAll();
    const user = users[0];
    const res = await request(app).put(`/api/users/${user.id}`).send({
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane@example.com',
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('user');
    expect(res.body.user).toHaveProperty('firstName', 'Jane');
  });

  it('should delete a user', async () => {
    const users = await User.findAll();
    const user = users[0];
    const res = await request(app).delete(`/api/users/${user.id}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('message', 'User deleted successfully');
  });
});
