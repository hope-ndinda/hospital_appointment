const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'UBUZIMA HEALTH LTD - Appointment Management API',
      version: '1.0.0',
      description: 'Hospital Appointment Management System API for UBUZIMA HEALTH LTD, Kigali Rwanda',
      contact: {
        name: 'UBUZIMA HEALTH LTD',
        email: 'info@ubuzima.rw',
      },
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Development server' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
