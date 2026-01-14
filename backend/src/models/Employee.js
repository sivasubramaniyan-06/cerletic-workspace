/**
 * Employee Model
 * 
 * @description Database operations for employees table
 * @author Cerletic Automation
 */

const { database } = require('../config');

/**
 * Employee model with database operations
 */
const Employee = {
    /**
     * Find all employees
     * @returns {Promise<Array>} List of employees
     */
    async findAll() {
        const result = await database.query(
            'SELECT * FROM employees ORDER BY created_at DESC'
        );
        return result.rows;
    },

    /**
     * Find employee by ID
     * @param {number} id - Employee ID
     * @returns {Promise<Object|null>} Employee or null
     */
    async findById(id) {
        const result = await database.query(
            'SELECT * FROM employees WHERE id = $1',
            [id]
        );
        return result.rows[0] || null;
    },

    /**
     * Find employee by email
     * @param {string} email - Employee email
     * @returns {Promise<Object|null>} Employee or null
     */
    async findByEmail(email) {
        const result = await database.query(
            'SELECT * FROM employees WHERE email = $1',
            [email]
        );
        return result.rows[0] || null;
    },

    /**
     * Find employees by role
     * @param {string} role - Role (founder/employee)
     * @returns {Promise<Array>} List of employees
     */
    async findByRole(role) {
        const result = await database.query(
            'SELECT * FROM employees WHERE role = $1 ORDER BY name',
            [role]
        );
        return result.rows;
    },

    /**
     * Create new employee
     * @param {Object} data - Employee data
     * @returns {Promise<Object>} Created employee
     */
    async create(data) {
        const { email, name, role = 'employee', department, avatarUrl } = data;
        const result = await database.query(
            `INSERT INTO employees (email, name, role, department, avatar_url)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
            [email, name, role, department, avatarUrl]
        );
        return result.rows[0];
    },

    /**
     * Update employee
     * @param {number} id - Employee ID
     * @param {Object} data - Update data
     * @returns {Promise<Object>} Updated employee
     */
    async update(id, data) {
        const { name, role, department, avatarUrl } = data;
        const result = await database.query(
            `UPDATE employees 
       SET name = COALESCE($2, name),
           role = COALESCE($3, role),
           department = COALESCE($4, department),
           avatar_url = COALESCE($5, avatar_url),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`,
            [id, name, role, department, avatarUrl]
        );
        return result.rows[0];
    },

    /**
     * Delete employee
     * @param {number} id - Employee ID
     * @returns {Promise<boolean>} Success status
     */
    async delete(id) {
        const result = await database.query(
            'DELETE FROM employees WHERE id = $1',
            [id]
        );
        return result.rowCount > 0;
    },

    /**
     * Count employees
     * @returns {Promise<number>} Total count
     */
    async count() {
        const result = await database.query(
            'SELECT COUNT(*) as count FROM employees'
        );
        return parseInt(result.rows[0].count, 10);
    }
};

module.exports = Employee;
