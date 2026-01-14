/**
 * Project Service
 * 
 * @description Business logic for project operations
 * @author Cerletic Automation
 */

const { Project, Task } = require('../models');

/**
 * Project service with business logic
 */
const ProjectService = {
    /**
     * Get all projects with task statistics
     * @returns {Promise<Array>} Projects with stats
     */
    async getAllProjects() {
        const projects = await Project.findAll();
        return projects;
    },

    /**
     * Get project by ID with tasks
     * @param {number} id - Project ID
     * @returns {Promise<Object>} Project with tasks
     */
    async getProjectById(id) {
        const [project, tasks] = await Promise.all([
            Project.findById(id),
            Task.findByProject(id)
        ]);

        if (!project) {
            return null;
        }

        return {
            ...project,
            tasks
        };
    },

    /**
     * Create new project
     * @param {Object} data - Project data
     * @returns {Promise<Object>} Created project
     */
    async createProject(data) {
        return Project.create(data);
    },

    /**
     * Update project
     * @param {number} id - Project ID
     * @param {Object} data - Update data
     * @returns {Promise<Object>} Updated project
     */
    async updateProject(id, data) {
        return Project.update(id, data);
    },

    /**
     * Delete project and associated tasks
     * @param {number} id - Project ID
     * @returns {Promise<boolean>} Success status
     */
    async deleteProject(id) {
        // Note: In production, consider soft delete or archiving
        return Project.delete(id);
    },

    /**
     * Get projects by owner
     * @param {number} ownerId - Owner employee ID
     * @returns {Promise<Array>} Owner's projects
     */
    async getProjectsByOwner(ownerId) {
        return Project.findByOwner(ownerId);
    }
};

module.exports = ProjectService;
