const request = require('supertest');
const sequelize = require('./config/database');
const app = require('./server');
require('dotenv').config();

// Will be executed once before all tests
module.exports = async () => {
  console.log('\nRunning global setup...');
  const port = process.env.PORT;

  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });

    // Start the server and save the instance globally
    global.__SERVER__ = app.listen(port, () => {
      console.log(`Global test server running on port ${port}`);
    });

    // Create a test user and log in to get a token
    await request(global.__SERVER__).post('/api/users/register').send({
      firstName: process.env.USER_FIRST_NAME,
      lastName: process.env.USER_LAST_NAME,
      email: process.env.USER_EMAIL,
      password: process.env.USER_PASS,
    });

    // Create a test user and log in to get a token
    const res = await request(global.__SERVER__).post('/api/users/login').send({
      email: process.env.USER_EMAIL,
      password: process.env.USER_PASS,
    });

    // Save the token globally
    global.__TOKEN__ = res.body.token;
  } catch (error) {
    console.error('Global setup failed:', error);
  }
};
