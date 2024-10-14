const express = require('express');
const bodyParser = require('body-parser');
const userRoutes = require('./routes/userRoutes');
const emailRoutes = require('./routes/emailRoutes');
const wishRoutes = require('./routes/wishRoutes');
const proofOfLifeRoutes = require('./routes/proofOfLifeRoutes');
const accountRoutes = require('./routes/accountRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const sequelize = require('./config/database');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const app = express();

app.use(bodyParser.json());

app.use('/api/users', userRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/wishes', wishRoutes);
app.use('/api/proof-of-life', proofOfLifeRoutes);
app.use('/api/account', accountRoutes);
app.use('/api/dashboard', dashboardRoutes);

sequelize.sync().catch((err) => {
  console.error('Unable to connect to the database:', err);
});

// Swagger configuration options
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'MyLastWish API',
      version: '1.0.0',
      description: 'API documentation for MyLastWish application',
    },
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT', // Specify the format
        },
      },
    },
    security: [
      {
        BearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.js'], // Path to the API docs
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

module.exports = app;
