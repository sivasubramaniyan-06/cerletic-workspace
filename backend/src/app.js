/**
 * Express Application Setup
 * 
 * @description Main Express app configuration with middleware
 * @author Cerletic Automation
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const routes = require('./routes');
const { errorHandler } = require('./middleware/errorHandler');
const { env } = require('./config');

// Initialize Express app
const app = express();

// ===========================================
// SECURITY MIDDLEWARE
// ===========================================

// Set security headers
app.use(helmet());

// Enable CORS
app.use(cors({
    origin: env.corsOrigin,
    credentials: true
}));

// ===========================================
// PARSING MIDDLEWARE
// ===========================================

// Parse JSON bodies
app.use(express.json({ limit: '10mb' }));

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// ===========================================
// LOGGING MIDDLEWARE
// ===========================================

// HTTP request logging
if (env.nodeEnv !== 'test') {
    app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
}

// ===========================================
// HEALTH CHECK
// ===========================================

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        environment: env.nodeEnv
    });
});

// ===========================================
// API ROUTES
// ===========================================

app.use('/api', routes);

// ===========================================
// ERROR HANDLING
// ===========================================

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.path} not found`
    });
});

// Global error handler
app.use(errorHandler);

module.exports = app;
