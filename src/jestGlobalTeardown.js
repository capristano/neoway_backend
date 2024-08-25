const sequelize = require('./config/database');

// Will be executed once after all tests
// to ensure there are no hanging connections
module.exports = async () => {
  console.log('Running global teardown...');

  if (global.__SERVER__) {
    await new Promise((resolve) => global.__SERVER__.close(resolve));
    console.log('Test server closed');
  }

  await sequelize.close();
  console.log('Database connection closed');
};
