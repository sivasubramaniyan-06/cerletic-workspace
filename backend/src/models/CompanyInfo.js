/**
 * CompanyInfo Model
 * 
 * @description Database operations for company_info table
 * @author Cerletic Automation
 */

const { database } = require('../config');

/**
 * CompanyInfo model with database operations
 */
const CompanyInfo = {
    /**
     * Find all company info entries
     * @returns {Promise<Array>} List of info entries
     */
    async findAll() {
        const result = await database.query(
            'SELECT * FROM company_info ORDER BY category, title'
        );
        return result.rows;
    },

    /**
     * Find info by key
     * @param {string} key - Info key
     * @returns {Promise<Object|null>} Info entry or null
     */
    async findByKey(key) {
        const result = await database.query(
            'SELECT * FROM company_info WHERE key = $1',
            [key]
        );
        return result.rows[0] || null;
    },

    /**
     * Find info by category
     * @param {string} category - Category name
     * @returns {Promise<Array>} List of info entries
     */
    async findByCategory(category) {
        const result = await database.query(
            'SELECT * FROM company_info WHERE category = $1 ORDER BY title',
            [category]
        );
        return result.rows;
    },

    /**
     * Create or update company info
     * @param {Object} data - Info data
     * @returns {Promise<Object>} Created/updated entry
     */
    async upsert(data) {
        const { key, title, content, category } = data;
        const result = await database.query(
            `INSERT INTO company_info (key, title, content, category)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (key) 
       DO UPDATE SET 
         title = EXCLUDED.title,
         content = EXCLUDED.content,
         category = EXCLUDED.category,
         updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
            [key, title, content, category]
        );
        return result.rows[0];
    },

    /**
     * Delete info entry
     * @param {string} key - Info key
     * @returns {Promise<boolean>} Success status
     */
    async delete(key) {
        const result = await database.query(
            'DELETE FROM company_info WHERE key = $1',
            [key]
        );
        return result.rowCount > 0;
    }
};

module.exports = CompanyInfo;
