/**
 * Task Service
 * 
 * @description Business logic for task operations
 * @author Cerletic Automation
 */

const { Task } = require('../models');

/**
 * Task service with business logic
 */
const TaskService = {
    /**
     * Get all tasks with optional filters
     * @param {Object} filters - Query filters
     * @returns {Promise<Array>} Filtered tasks
     */
    async getAllTasks(filters = {}) {
        return Task.findAll(filters);
    },

    /**
     * Get task by ID
     * @param {number} id - Task ID
     * @returns {Promise<Object|null>} Task or null
     */
    async getTaskById(id) {
        return Task.findById(id);
    },

    /**
     * Get tasks assigned to employee
     * @param {number} employeeId - Employee ID
     * @returns {Promise<Array>} Employee's tasks
     */
    async getTasksByAssignee(employeeId) {
        return Task.findByAssignee(employeeId);
    },

    /**
     * Create new task
     * @param {Object} data - Task data
     * @returns {Promise<Object>} Created task
     */
    async createTask(data) {
        return Task.create(data);
    },

    /**
     * Update task
     * @param {number} id - Task ID
     * @param {Object} data - Update data
     * @returns {Promise<Object>} Updated task
     */
    async updateTask(id, data) {
        return Task.update(id, data);
    },

    /**
     * Update task status
     * @param {number} id - Task ID
     * @param {string} status - New status
     * @returns {Promise<Object>} Updated task
     */
    async updateTaskStatus(id, status) {
        const validStatuses = ['todo', 'in-progress', 'completed'];
        if (!validStatuses.includes(status)) {
            throw new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
        }
        return Task.updateStatus(id, status);
    },

    /**
     * Delete task
     * @param {number} id - Task ID
     * @returns {Promise<boolean>} Success status
     */
    async deleteTask(id) {
        return Task.delete(id);
    },

    /**
     * Get task statistics
     * @param {Object} filters - Optional filters
     * @returns {Promise<Object>} Task counts by status
     */
    async getTaskStats(filters = {}) {
        return Task.countByStatus(filters);
    }
};

module.exports = TaskService;
