/**
 * Environment Configuration
 * 
 * @description Centralized environment variable management
 * @author Cerletic Automation
 */

const env = {
    // Server
    nodeEnv: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT, 10) || 5000,

    // Database
    db: {
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT, 10) || 5432,
        name: process.env.DB_NAME || 'cerletic_workspace',
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || ''
    },

    // CORS
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',

    // Logging
    logLevel: process.env.LOG_LEVEL || 'debug'
};

module.exports = env;
