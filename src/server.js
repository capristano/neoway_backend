const express = require('express');
const bodyParser = require('body-parser');
const userRoutes = require('./routes/userRoutes');
const emailRoutes = require('./routes/emailRoutes');
const wishRoutes = require('./routes/wishRoutes');
const proofOfLifeRoutes = require('./routes/proofOfLifeRoutes');
const accountRoutes = require('./routes/accountRoutes');
const sequelize = require('./config/database');
require('dotenv').config();

const app = express();

app.use(bodyParser.json());

app.use('/api/users', userRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/wishes', wishRoutes);
app.use('/api/proof-of-life', proofOfLifeRoutes);
app.use('/api/account', accountRoutes);

sequelize.sync().catch((err) => {
  console.error('Unable to connect to the database:', err);
});

module.exports = app;
