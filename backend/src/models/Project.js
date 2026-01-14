/**
 * Project Model
 * 
 * @description Database operations for projects table
 * @author Cerletic Automation
 */

const { database } = require('../config');

/**
 * Project model with database operations
 */
const Project = {
    /**
     * Find all projects with owner details
     * @returns {Promise<Array>} List of projects
     */
    async findAll() {
        const result = await database.query(`
      SELECT p.*, 
             e.name as owner_name,
             e.email as owner_email,
             (SELECT COUNT(*) FROM tasks WHERE project_id = p.id) as task_count
      FROM projects p
      LEFT JOIN employees e ON p.owner_id = e.id
      ORDER BY p.created_at DESC
    `);
        return result.rows;
    },

    /**
     * Find project by ID with full details
     * @param {number} id - Project ID
     * @returns {Promise<Object|null>} Project or null
     */
    async findById(id) {
        const result = await database.query(`
      SELECT p.*, 
             e.name as owner_name,
             e.email as owner_email
      FROM projects p
      LEFT JOIN employees e ON p.owner_id = e.id
      WHERE p.id = $1
    `, [id]);
        return result.rows[0] || null;
    },

    /**
     * Find projects by owner
     * @param {number} ownerId - Owner employee ID
     * @returns {Promise<Array>} List of projects
     */
    async findByOwner(ownerId) {
        const result = await database.query(
            'SELECT * FROM projects WHERE owner_id = $1 ORDER BY created_at DESC',
            [ownerId]
        );
        return result.rows;
    },

    /**
     * Find projects by status
     * @param {string} status - Project status
     * @returns {Promise<Array>} List of projects
     */
    async findByStatus(status) {
        const result = await database.query(
            'SELECT * FROM projects WHERE status = $1 ORDER BY created_at DESC',
            [status]
        );
        return result.rows;
    },

    /**
     * Create new project
     * @param {Object} data - Project data
     * @returns {Promise<Object>} Created project
     */
    async create(data) {
        const { name, description, status = 'active', ownerId, startDate, endDate, createdBy } = data;
        const result = await database.query(
            `INSERT INTO projects (name, description, status, owner_id, start_date, end_date, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
            [name, description, status, ownerId, startDate, endDate, createdBy]
        );
        return result.rows[0];
    },

    /**
     * Update project
     * @param {number} id - Project ID
     * @param {Object} data - Update data
     * @returns {Promise<Object>} Updated project
     */
    async update(id, data) {
        const { name, description, status, ownerId, startDate, endDate } = data;
        const result = await database.query(
            `UPDATE projects 
       SET name = COALESCE($2, name),
           description = COALESCE($3, description),
           status = COALESCE($4, status),
           owner_id = COALESCE($5, owner_id),
           start_date = COALESCE($6, start_date),
           end_date = COALESCE($7, end_date),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`,
            [id, name, description, status, ownerId, startDate, endDate]
        );
        return result.rows[0];
    },

    /**
     * Delete project
     * @param {number} id - Project ID
     * @returns {Promise<boolean>} Success status
     */
    async delete(id) {
        const result = await database.query(
            'DELETE FROM projects WHERE id = $1',
            [id]
        );
        return result.rowCount > 0;
    },

    /**
     * Count projects
     * @param {string} status - Optional status filter
     * @returns {Promise<number>} Total count
     */
    async count(status = null) {
        let query = 'SELECT COUNT(*) as count FROM projects';
        const params = [];

        if (status) {
            query += ' WHERE status = $1';
            params.push(status);
        }

        const result = await database.query(query, params);
        return parseInt(result.rows[0].count, 10);
    }
};

module.exports = Project;
