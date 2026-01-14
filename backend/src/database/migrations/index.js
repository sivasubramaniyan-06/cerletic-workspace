/**
 * Database Migration Runner
 * 
 * @description Runs database migrations (schema creation)
 * @author Cerletic Automation
 */

const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config();

// Database configuration
const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    database: process.env.DB_NAME || 'cerletic_workspace',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || ''
});

/**
 * Run database migrations
 */
async function runMigrations() {
    console.log('🚀 Starting database migrations...\n');

    const client = await pool.connect();

    try {
        // Read schema file
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        console.log('📄 Executing schema.sql...');
        await client.query(schema);
        console.log('✅ Schema created successfully!\n');

        // List created tables
        const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_type = 'BASE TABLE'
      ORDER BY table_name
    `);

        console.log('📋 Created tables:');
        tablesResult.rows.forEach(row => {
            console.log(`   - ${row.table_name}`);
        });

        console.log('\n✨ Migrations completed successfully!');

    } catch (error) {
        console.error('❌ Migration failed:', error.message);
        process.exit(1);
    } finally {
        client.release();
        await pool.end();
    }
}

// Run if called directly
if (require.main === module) {
    runMigrations();
}

module.exports = { runMigrations };
