const express = require('express');
const bodyParser = require('body-parser');
const requestCounter = require('./middleware/requestCounter');
const userRoutes = require('./routes/userRoutes');
const personRoutes = require('./routes/personRoutes');
const statusRoutes = require('./routes/statusRoutes');
const sequelize = require('./config/database');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const app = express();

app.use(bodyParser.json());
app.use(requestCounter);
app.use('/api/users', userRoutes);
app.use('/api/person', personRoutes);
app.use('/api/status', statusRoutes);

sequelize.sync().catch((err) => {
  console.error('Unable to connect to the database:', err);
});

// Swagger configuration options
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Neoway API',
      version: '1.0.0',
      description: 'API documentation for Neoway application',
    },
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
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
