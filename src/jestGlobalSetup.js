const request = require('supertest');
const { Sequelize } = require('sequelize');
const app = require('./server');
require('dotenv').config();

// Will be executed once before all tests
module.exports = async () => {
  console.log('\nRunning global setup...');
  const port = process.env.PORT;

  try {
    const sequelizeNoDB = new Sequelize(
      null, // No database specified here
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_HOST || '127.0.0.1',
        dialect: 'mariadb',
        logging: false,
      }
    );

    // Create the database if it doesn't exist
    await sequelizeNoDB.query(
      `CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME};`
    );

    // Close the connection used to create a DB
    await sequelizeNoDB.close();

    // Import here to avoid unnecessary log errors
    const sequelize = require('./config/database');

    // Connect to database
    await sequelize.authenticate();

    // Force to recreate database models
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');
    await sequelize.sync({ force: true });
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');

    // Start the server and ensure it is fully started before making requests
    await new Promise((resolve) => {
      global.__SERVER__ = app.listen(port, () => {
        console.log(`Global test server running on port ${port}`);
        resolve();
      });
    });

    // Create a test user and log in to get a token
    await request(global.__SERVER__).post('/api/users/register').send({
      firstName: process.env.USER_FIRST_NAME,
      lastName: process.env.USER_LAST_NAME,
      email: process.env.USER_EMAIL,
      password: process.env.USER_PASS,
    });

    // Log in with the created user to get a token
    const res = await request(global.__SERVER__).post('/api/users/login').send({
      email: process.env.USER_EMAIL,
      password: process.env.USER_PASS,
    });

    if (!res.body.token) {
      throw new Error('Login failed: Token not received');
    }

    // Save the token globally
    global.__TOKEN__ = res.body.token;
  } catch (error) {
    console.error('Global setup failed:', error);
  }
};
