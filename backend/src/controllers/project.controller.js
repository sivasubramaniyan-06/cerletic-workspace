/**
 * Project Controller
 * 
 * @description Request handlers for project endpoints
 * @author Cerletic Automation
 */

const { ProjectService } = require('../services');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Project controller
 */
const ProjectController = {
    /**
     * Get all projects
     * GET /api/projects
     */
    async getAll(req, res) {
        try {
            const projects = await ProjectService.getAllProjects();
            return successResponse(res, projects, 'Projects retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Get project by ID
     * GET /api/projects/:id
     */
    async getById(req, res) {
        try {
            const { id } = req.params;
            const project = await ProjectService.getProjectById(parseInt(id, 10));

            if (!project) {
                return errorResponse(res, 'Project not found', 404);
            }

            return successResponse(res, project, 'Project retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Create project
     * POST /api/projects
     */
    async create(req, res) {
        try {
            const project = await ProjectService.createProject(req.body);
            return successResponse(res, project, 'Project created', 201);
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Update project
     * PUT /api/projects/:id
     */
    async update(req, res) {
        try {
            const { id } = req.params;
            const project = await ProjectService.updateProject(parseInt(id, 10), req.body);

            if (!project) {
                return errorResponse(res, 'Project not found', 404);
            }

            return successResponse(res, project, 'Project updated');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Delete project
     * DELETE /api/projects/:id
     */
    async delete(req, res) {
        try {
            const { id } = req.params;
            const deleted = await ProjectService.deleteProject(parseInt(id, 10));

            if (!deleted) {
                return errorResponse(res, 'Project not found', 404);
            }

            return successResponse(res, null, 'Project deleted');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    }
};

module.exports = ProjectController;
