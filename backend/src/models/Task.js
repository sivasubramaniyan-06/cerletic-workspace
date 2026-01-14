/**
 * Task Model
 * 
 * @description Database operations for tasks table
 * @author Cerletic Automation
 */

const { database } = require('../config');

/**
 * Task model with database operations
 */
const Task = {
    /**
     * Find all tasks with relations
     * @param {Object} filters - Optional filters
     * @returns {Promise<Array>} List of tasks
     */
    async findAll(filters = {}) {
        let query = `
      SELECT t.*, 
             p.name as project_name,
             e.name as assignee_name,
             e.avatar_url as assignee_avatar
      FROM tasks t
      LEFT JOIN projects p ON t.project_id = p.id
      LEFT JOIN employees e ON t.assignee_id = e.id
      WHERE 1=1
    `;
        const params = [];
        let paramIndex = 1;

        if (filters.projectId) {
            query += ` AND t.project_id = $${paramIndex++}`;
            params.push(filters.projectId);
        }

        if (filters.assigneeId) {
            query += ` AND t.assignee_id = $${paramIndex++}`;
            params.push(filters.assigneeId);
        }

        if (filters.status) {
            query += ` AND t.status = $${paramIndex++}`;
            params.push(filters.status);
        }

        if (filters.priority) {
            query += ` AND t.priority = $${paramIndex++}`;
            params.push(filters.priority);
        }

        query += ' ORDER BY t.deadline ASC NULLS LAST, t.created_at DESC';

        const result = await database.query(query, params);
        return result.rows;
    },

    /**
     * Find task by ID with full details
     * @param {number} id - Task ID
     * @returns {Promise<Object|null>} Task or null
     */
    async findById(id) {
        const result = await database.query(`
      SELECT t.*, 
             p.name as project_name,
             e.name as assignee_name,
             e.avatar_url as assignee_avatar,
             c.name as creator_name
      FROM tasks t
      LEFT JOIN projects p ON t.project_id = p.id
      LEFT JOIN employees e ON t.assignee_id = e.id
      LEFT JOIN employees c ON t.created_by = c.id
      WHERE t.id = $1
    `, [id]);
        return result.rows[0] || null;
    },

    /**
     * Find tasks by assignee
     * @param {number} assigneeId - Assignee employee ID
     * @returns {Promise<Array>} List of tasks
     */
    async findByAssignee(assigneeId) {
        return this.findAll({ assigneeId });
    },

    /**
     * Find tasks by project
     * @param {number} projectId - Project ID
     * @returns {Promise<Array>} List of tasks
     */
    async findByProject(projectId) {
        return this.findAll({ projectId });
    },

    /**
     * Create new task
     * @param {Object} data - Task data
     * @returns {Promise<Object>} Created task
     */
    async create(data) {
        const {
            title,
            description,
            status = 'todo',
            priority = 'medium',
            projectId,
            assigneeId,
            createdBy,
            deadline
        } = data;

        const result = await database.query(
            `INSERT INTO tasks (title, description, status, priority, project_id, assignee_id, created_by, deadline)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
            [title, description, status, priority, projectId, assigneeId, createdBy, deadline]
        );
        return result.rows[0];
    },

    /**
     * Update task
     * @param {number} id - Task ID
     * @param {Object} data - Update data
     * @returns {Promise<Object>} Updated task
     */
    async update(id, data) {
        const { title, description, status, priority, projectId, assigneeId, deadline } = data;
        const result = await database.query(
            `UPDATE tasks 
       SET title = COALESCE($2, title),
           description = COALESCE($3, description),
           status = COALESCE($4, status),
           priority = COALESCE($5, priority),
           project_id = COALESCE($6, project_id),
           assignee_id = COALESCE($7, assignee_id),
           deadline = COALESCE($8, deadline),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`,
            [id, title, description, status, priority, projectId, assigneeId, deadline]
        );
        return result.rows[0];
    },

    /**
     * Update task status only
     * @param {number} id - Task ID
     * @param {string} status - New status
     * @returns {Promise<Object>} Updated task
     */
    async updateStatus(id, status) {
        const result = await database.query(
            `UPDATE tasks 
       SET status = $2, updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`,
            [id, status]
        );
        return result.rows[0];
    },

    /**
     * Delete task
     * @param {number} id - Task ID
     * @returns {Promise<boolean>} Success status
     */
    async delete(id) {
        const result = await database.query(
            'DELETE FROM tasks WHERE id = $1',
            [id]
        );
        return result.rowCount > 0;
    },

    /**
     * Count tasks with optional filters
     * @param {Object} filters - Optional filters
     * @returns {Promise<Object>} Count by status
     */
    async countByStatus(filters = {}) {
        let query = `
      SELECT status, COUNT(*) as count 
      FROM tasks 
      WHERE 1=1
    `;
        const params = [];
        let paramIndex = 1;

        if (filters.assigneeId) {
            query += ` AND assignee_id = $${paramIndex++}`;
            params.push(filters.assigneeId);
        }

        if (filters.projectId) {
            query += ` AND project_id = $${paramIndex++}`;
            params.push(filters.projectId);
        }

        query += ' GROUP BY status';

        const result = await database.query(query, params);

        // Convert to object format
        const counts = { todo: 0, 'in-progress': 0, completed: 0 };
        result.rows.forEach(row => {
            counts[row.status] = parseInt(row.count, 10);
        });

        return counts;
    }
};

module.exports = Task;
