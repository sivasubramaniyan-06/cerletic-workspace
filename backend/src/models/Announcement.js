/**
 * Announcement Model
 * 
 * @description Database operations for announcements table
 * @author Cerletic Automation
 */

const { database } = require('../config');

/**
 * Announcement model with database operations
 */
const Announcement = {
    /**
     * Find all announcements with author details
     * @returns {Promise<Array>} List of announcements
     */
    async findAll() {
        const result = await database.query(`
      SELECT a.*, 
             e.name as author_name,
             e.avatar_url as author_avatar
      FROM announcements a
      LEFT JOIN employees e ON a.author_id = e.id
      ORDER BY a.published_at DESC
    `);
        return result.rows;
    },

    /**
     * Find announcement by ID
     * @param {number} id - Announcement ID
     * @returns {Promise<Object|null>} Announcement or null
     */
    async findById(id) {
        const result = await database.query(`
      SELECT a.*, 
             e.name as author_name,
             e.avatar_url as author_avatar
      FROM announcements a
      LEFT JOIN employees e ON a.author_id = e.id
      WHERE a.id = $1
    `, [id]);
        return result.rows[0] || null;
    },

    /**
     * Find recent announcements
     * @param {number} limit - Max number of announcements
     * @returns {Promise<Array>} List of announcements
     */
    async findRecent(limit = 5) {
        const result = await database.query(`
      SELECT a.*, 
             e.name as author_name,
             e.avatar_url as author_avatar
      FROM announcements a
      LEFT JOIN employees e ON a.author_id = e.id
      ORDER BY a.published_at DESC
      LIMIT $1
    `, [limit]);
        return result.rows;
    },

    /**
     * Create new announcement
     * @param {Object} data - Announcement data
     * @returns {Promise<Object>} Created announcement
     */
    async create(data) {
        const { title, content, priority = 'normal', authorId } = data;
        const result = await database.query(
            `INSERT INTO announcements (title, content, priority, author_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
            [title, content, priority, authorId]
        );
        return result.rows[0];
    },

    /**
     * Update announcement
     * @param {number} id - Announcement ID
     * @param {Object} data - Update data
     * @returns {Promise<Object>} Updated announcement
     */
    async update(id, data) {
        const { title, content, priority } = data;
        const result = await database.query(
            `UPDATE announcements 
       SET title = COALESCE($2, title),
           content = COALESCE($3, content),
           priority = COALESCE($4, priority)
       WHERE id = $1
       RETURNING *`,
            [id, title, content, priority]
        );
        return result.rows[0];
    },

    /**
     * Delete announcement
     * @param {number} id - Announcement ID
     * @returns {Promise<boolean>} Success status
     */
    async delete(id) {
        const result = await database.query(
            'DELETE FROM announcements WHERE id = $1',
            [id]
        );
        return result.rowCount > 0;
    },

    /**
     * Count announcements
     * @returns {Promise<number>} Total count
     */
    async count() {
        const result = await database.query(
            'SELECT COUNT(*) as count FROM announcements'
        );
        return parseInt(result.rows[0].count, 10);
    }
};

module.exports = Announcement;
