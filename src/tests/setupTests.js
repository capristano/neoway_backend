const request = require('supertest');
const app = require('../server');
const sequelize = require('../config/database');

let token;

beforeAll(async () => {
  try {
    await sequelize.authenticate(); // Ensure the database connection is established
    await sequelize.sync({ force: true }); // Drop and recreate all tables
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }

  // Create a test user and log in to get a token
  await request(app).post('/api/users/register').send({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'password',
  });

  const res = await request(app).post('/api/users/login').send({
    email: 'john@example.com',
    password: 'password',
  });

  token = res.body.token;
});

afterAll(async () => {
  await sequelize.close();
  app.close && app.close();
});

const getToken = () => token;

module.exports = {
  app,
  getToken,
};
