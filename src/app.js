require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');
const errorHandler = require('./middlewares/errorHandler.middleware');

const app = express();

// Security middleware
app.use(helmet());

// CORS
app.use(cors());

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static upload files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Swagger API documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'HeartVision API Documentation',
}));

// API routes
const API_PREFIX = process.env.API_PREFIX || '/api';

// Health check endpoint
app.get(`${API_PREFIX}/health`, (req, res) => {
  res.json({
    success: true,
    message: 'HeartVision API is running',
    timestamp: new Date().toISOString(),
  });
});

// Mount routes
const routes = require('./routes');
app.use(API_PREFIX, routes);

// Global error handler (must be after all routes)
app.use(errorHandler);

module.exports = app;
