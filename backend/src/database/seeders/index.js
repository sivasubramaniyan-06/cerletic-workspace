/**
 * Database Seeder Runner
 * 
 * @description Runs database seeders (dummy data)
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
 * Run database seeders
 */
async function runSeeders() {
    console.log('🌱 Starting database seeding...\n');

    const client = await pool.connect();

    try {
        // Read seed file
        const seedPath = path.join(__dirname, '..', 'seed.sql');
        const seedData = fs.readFileSync(seedPath, 'utf8');

        console.log('📄 Executing seed.sql...');
        await client.query(seedData);
        console.log('✅ Seed data inserted successfully!\n');

        // Show counts
        const counts = await Promise.all([
            client.query('SELECT COUNT(*) as count FROM employees'),
            client.query('SELECT COUNT(*) as count FROM projects'),
            client.query('SELECT COUNT(*) as count FROM tasks'),
            client.query('SELECT COUNT(*) as count FROM announcements'),
            client.query('SELECT COUNT(*) as count FROM company_info')
        ]);

        console.log('📊 Inserted records:');
        console.log(`   - Employees: ${counts[0].rows[0].count}`);
        console.log(`   - Projects: ${counts[1].rows[0].count}`);
        console.log(`   - Tasks: ${counts[2].rows[0].count}`);
        console.log(`   - Announcements: ${counts[3].rows[0].count}`);
        console.log(`   - Company Info: ${counts[4].rows[0].count}`);

        console.log('\n✨ Seeding completed successfully!');

    } catch (error) {
        console.error('❌ Seeding failed:', error.message);
        process.exit(1);
    } finally {
        client.release();
        await pool.end();
    }
}

// Run if called directly
if (require.main === module) {
    runSeeders();
}

module.exports = { runSeeders };
