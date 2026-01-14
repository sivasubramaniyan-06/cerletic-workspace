/**
 * Database Configuration
 * 
 * @description PostgreSQL connection pool configuration
 * @author Cerletic Automation
 */

const { Pool } = require('pg');
const env = require('./env');

// Create connection pool
const pool = new Pool({
    host: env.db.host,
    port: env.db.port,
    database: env.db.name,
    user: env.db.user,
    password: env.db.password,
    max: 20,                    // Maximum pool size
    idleTimeoutMillis: 30000,   // Close idle clients after 30s
    connectionTimeoutMillis: 2000
});

// Log connection events in development
if (env.nodeEnv === 'development') {
    pool.on('connect', () => {
        console.log('Database connection established');
    });

    pool.on('error', (err) => {
        console.error('Unexpected database error:', err);
    });
}

/**
 * Execute a query on the database
 * @param {string} text - SQL query text
 * @param {Array} params - Query parameters
 * @returns {Promise} Query result
 */
const query = (text, params) => pool.query(text, params);

/**
 * Get a client from the pool for transactions
 * @returns {Promise} Database client
 */
const getClient = () => pool.connect();

module.exports = {
    pool,
    query,
    getClient
};
